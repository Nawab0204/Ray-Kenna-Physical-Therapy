import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLINIC_FAQS } from './src/data/faqs.ts';
import { ARTICLES } from './src/data/articles.ts';
import { TREATMENTS } from './src/data/treatments.ts';
import { CLINIC_INFO } from './src/data/clinicConfig.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Ephemeral fallback signing key when SESSION_SECRET is unset
const RUNTIME_SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

interface EnquiryRecord {
  id: string;
  referenceId: string;
  fullName: string;
  telephone: string;
  email: string;
  preferredDate: string;
  preferredContactMethod: 'Telephone' | 'Email';
  treatmentPreference: string;
  status: 'New' | 'Contacted' | 'Scheduled' | 'Archived';
  createdAt: string;
}

interface ClinicStore {
  adminCredential: {
    salt: string;
    hash: string;
  } | null;
  settings: {
    openingHoursNotice: string;
    appointmentsPolicy: string;
    messengerUrl: string;
  };
  faqs: typeof CLINIC_FAQS;
  enquiries: EnquiryRecord[];
}

const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'clinic-store.json');

function loadStore(): ClinicStore {
  const defaultStore: ClinicStore = {
    adminCredential: null,
    settings: {
      openingHoursNotice: CLINIC_INFO.openingHoursNotice,
      appointmentsPolicy: CLINIC_INFO.appointmentsPolicy,
      messengerUrl: process.env.VITE_FACEBOOK_MESSENGER_URL || '',
    },
    faqs: CLINIC_FAQS,
    enquiries: [],
  };

  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as Partial<ClinicStore>;
      return {
        adminCredential: parsed.adminCredential || null,
        settings: { ...defaultStore.settings, ...(parsed.settings || {}) },
        faqs: Array.isArray(parsed.faqs) && parsed.faqs.length > 0 ? parsed.faqs : CLINIC_FAQS,
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      };
    }
  } catch {
    // Use default store if disk read fails
  }
  return defaultStore;
}

function saveStore(store: ClinicStore): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // Keep operating cleanly in memory if filesystem is read-only
  }
}

let clinicStore: ClinicStore = loadStore();

// Sliding-window IP rate limiter
const rateBuckets = new Map<string, number[]>();
function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    rateBuckets.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return true;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

// Scrypt password hashing & verification
function hashPasscode(passcode: string): { salt: string; hash: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPasscode(passcode: string, salt: string, expectedHash: string): boolean {
  const derived = crypto.scryptSync(passcode, salt, 64);
  const expectedBuf = Buffer.from(expectedHash, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

// Signed Bearer session tokens (HMAC-SHA256)
function issueSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'clinic_admin',
      exp: Date.now() + 1000 * 60 * 60 * 8, // 8 hours
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', RUNTIME_SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', RUNTIME_SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!safeEqualStrings(sig, expectedSig)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'clinic_admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ ok: false, error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ ok: false, error: 'Session expired or invalid.' });
    return;
  }
  next();
}

function getBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || 'localhost:3000';
  return `${proto}://${host}`;
}

// Route SEO metadata for server-side injection
const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Ray Kenna Physical Therapy | Physical Therapy in Letterkenny, Co. Donegal',
    description:
      'Personalised physical therapy, shockwave therapy, dry needling, remedial massage, and sports injury rehabilitation in Letterkenny, Co. Donegal.',
  },
  '/about': {
    title: 'About Ray Kenna | Physical Therapy Clinic in Letterkenny, Donegal',
    description:
      'Learn about Ray Kenna Physical Therapy in Letterkenny, Co. Donegal—our assessment-led approach, clinic values, and accessibility.',
  },
  '/treatments': {
    title: 'Treatments & Services | Ray Kenna Physical Therapy Letterkenny',
    description:
      'Explore I.I.P.T. Physical Therapy, Shockwave Therapy, Faradic Electrotherapy, Remedial Massage, Dry Needling, and Differential Diagnosis.',
  },
  '/sports-rehabilitation': {
    title: 'Sports Injury Rehabilitation in Letterkenny | Ray Kenna Physical Therapy',
    description:
      'Assessment-led sports injury rehabilitation in Letterkenny, Co. Donegal for rugby, running, golf, and recreational athletes.',
  },
  '/conditions': {
    title: 'Conditions & Symptoms | Ray Kenna Physical Therapy Letterkenny',
    description:
      'Educational guide to back discomfort, neck and shoulder pain, tendon symptoms, muscle tension, and sports injuries in Letterkenny.',
  },
  '/contact': {
    title: 'Contact & Appointment Enquiries | Ray Kenna Physical Therapy Letterkenny',
    description:
      'Request an appointment or contact Ray Kenna Physical Therapy at 2 Woodlands Grove, Woodland, Letterkenny, Co. Donegal, F92 R82T.',
  },
};

for (const t of TREATMENTS) {
  ROUTE_SEO[t.path] = { title: t.seoTitle, description: t.seoDescription };
}

function escapeHtmlAttr(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

async function createServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  // Security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader(
      'Content-Security-Policy-Report-Only',
      "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; frame-src https://maps.google.com https://www.google.com; connect-src 'self' https://www.google-analytics.com;"
    );
    next();
  });

  // Robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const staticPaths = [
      '/',
      '/about',
      '/treatments',
      ...TREATMENTS.map((t) => t.path),
      '/sports-rehabilitation',
      '/conditions',
      '/patient-information',
      '/your-first-appointment',
      '/reviews',
      '/resources',
      ...ARTICLES.map((a) => `/resources/${a.slug}`),
      '/faq',
      '/contact',
      '/privacy-policy',
      '/cookie-policy',
      '/terms',
      '/accessibility',
    ];
    const today = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPaths
  .map(
    (p) => `  <url>
    <loc>${escapeHtmlAttr(`${baseUrl}${p}`)}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Experimental llms.txt discovery aid
  app.get('/llms.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain').send(
      [
        `# ${CLINIC_INFO.businessName}`,
        '',
        `> Experimental AI discovery summary. Does not guarantee search or AI engine inclusion.`,
        '',
        `- Practitioner: ${CLINIC_INFO.practitioner}`,
        `- Category: ${CLINIC_INFO.category}`,
        `- Address: ${CLINIC_INFO.address.full}`,
        `- Telephone: ${CLINIC_INFO.telephone}`,
        `- Email: ${CLINIC_INFO.email}`,
        `- Appointments: ${CLINIC_INFO.appointmentsPolicy}`,
        `- Accessibility: ${CLINIC_INFO.accessibility.join(', ')}`,
        `- Payments: ${CLINIC_INFO.paymentMethods.join(', ')}`,
        '',
        '## Confirmed Services',
        ...TREATMENTS.map((t) => `- [${t.title}](${baseUrl}${t.path}): ${t.summary}`),
        '',
        '## Key Pages',
        `- [About Ray Kenna](${baseUrl}/about)`,
        `- [Sports Injury Rehabilitation](${baseUrl}/sports-rehabilitation)`,
        `- [Conditions & Symptoms](${baseUrl}/conditions)`,
        `- [Health & Recovery Resources](${baseUrl}/resources)`,
        `- [Frequently Asked Questions](${baseUrl}/faq)`,
        `- [Contact & Appointment Enquiries](${baseUrl}/contact)`,
      ].join('\n')
    );
  });

  // Public CMS data
  app.get('/api/public/clinic-data', (_req, res) => {
    res.json({
      faqs: clinicStore.faqs,
      articles: ARTICLES,
      settings: clinicStore.settings,
    });
  });

  // Authorised Google Places API proxy (never exposes server API keys)
  app.get('/api/reviews/google', async (_req, res) => {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    const placeId = process.env.GOOGLE_PLACE_ID;

    const suppliedSummary = {
      rating: CLINIC_INFO.reputation.googleRating,
      reviewCount: CLINIC_INFO.reputation.googleReviewCount,
      sourceNote: CLINIC_INFO.reputation.googleNote,
    };

    if (!apiKey || !placeId) {
      res.json({
        configured: false,
        placeUrl: CLINIC_INFO.mapsQueryUrl,
        writeReviewUrl: CLINIC_INFO.mapsQueryUrl,
        suppliedSummary,
      });
      return;
    }

    try {
      const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
        placeId
      )}&fields=rating,user_ratings_total,reviews,url&key=${encodeURIComponent(apiKey)}`;
      const apiRes = await fetch(url);
      if (!apiRes.ok) {
        res.json({ configured: false, suppliedSummary });
        return;
      }
      const data = (await apiRes.json()) as {
        status?: string;
        result?: {
          rating?: number;
          user_ratings_total?: number;
          url?: string;
          reviews?: Array<{
            author_name?: string;
            rating?: number;
            relative_time_description?: string;
            text?: string;
          }>;
        };
      };
      if (data.status !== 'OK' || !data.result) {
        res.json({ configured: false, suppliedSummary });
        return;
      }
      res.json({
        configured: true,
        placeUrl: data.result.url || CLINIC_INFO.mapsQueryUrl,
        writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
          placeId
        )}`,
        rating: data.result.rating,
        userRatingsTotal: data.result.user_ratings_total,
        reviews: (data.result.reviews || []).map((r) => ({
          authorName: r.author_name || 'Google Reviewer',
          rating: r.rating || 5,
          relativeTimeDescription: r.relative_time_description || '',
          text: r.text || '',
        })),
        suppliedSummary,
      });
    } catch {
      res.json({ configured: false, suppliedSummary });
    }
  });

  // Appointment Enquiry submission endpoint
  app.post('/api/enquiries', (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`enquiry:${ip}`, 6, 15 * 60 * 1000)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiry attempts. Please wait a few minutes or call +353 87 996 4294.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Spam honeypot & timing checks
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ ok: false, error: 'Submission could not be verified.' });
      return;
    }
    if (typeof body.formStartedAt === 'number' && Date.now() - body.formStartedAt < 800) {
      res.status(400).json({ ok: false, error: 'Please review the form before submitting.' });
      return;
    }

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const telephone = typeof body.telephone === 'string' ? body.telephone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const preferredDate = typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
    const preferredContactMethod =
      body.preferredContactMethod === 'Email' ? 'Email' : 'Telephone';
    const treatmentPreference =
      typeof body.treatmentPreference === 'string'
        ? body.treatmentPreference.trim().slice(0, 100)
        : '';
    const privacyAccepted = body.privacyAccepted === true;

    if (fullName.length < 2 || fullName.length > 100) {
      res.status(400).json({ ok: false, error: 'Please provide your full name (2–100 characters).' });
      return;
    }
    if (!/^[+\d\s().-]{7,24}$/.test(telephone)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid telephone number.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      res.status(400).json({ ok: false, error: 'Please choose a valid preferred appointment date.' });
      return;
    }
    if (!privacyAccepted) {
      res.status(400).json({ ok: false, error: 'Privacy acknowledgement is required.' });
      return;
    }

    const id = crypto.randomUUID();
    const referenceId = `RK-${id.slice(0, 6).toUpperCase()}`;
    const record: EnquiryRecord = {
      id,
      referenceId,
      fullName,
      telephone,
      email,
      preferredDate,
      preferredContactMethod,
      treatmentPreference,
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    clinicStore.enquiries.unshift(record);
    saveStore(clinicStore);

    res.status(201).json({
      ok: true,
      referenceId,
      message:
        'Thank you. Your enquiry has been recorded and will be reviewed by Ray Kenna Physical Therapy. Your appointment is not confirmed until the clinic contacts you directly.',
    });
  });

  // Admin authentication endpoints
  app.get('/api/admin/auth/status', (_req, res) => {
    const envPasscodeActive = Boolean(
      process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0
    );
    const needsSetup = !envPasscodeActive && !clinicStore.adminCredential;
    const googlePlacesConfigured = Boolean(
      process.env.GOOGLE_PLACES_API_KEY && process.env.GOOGLE_PLACE_ID
    );
    res.json({
      needsSetup,
      envPasscodeActive,
      googlePlacesConfigured,
    });
  });

  app.post('/api/admin/auth/setup', (req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode || clinicStore.adminCredential) {
      res.status(409).json({
        ok: false,
        error: 'Administrator passcode is already configured.',
      });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (passcode.length < 10 || passcode.length > 128) {
      res.status(400).json({
        ok: false,
        error: 'Passcode must be between 10 and 128 characters.',
      });
      return;
    }
    clinicStore.adminCredential = hashPasscode(passcode);
    saveStore(clinicStore);
    res.status(201).json({ ok: true, token: issueSessionToken() });
  });

  app.post('/api/admin/auth/login', (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({ ok: false, error: 'Too many sign-in attempts. Please wait.' });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();

    let valid = false;
    if (envPasscode) {
      valid = safeEqualStrings(passcode, envPasscode);
    } else if (clinicStore.adminCredential) {
      valid = verifyPasscode(
        passcode,
        clinicStore.adminCredential.salt,
        clinicStore.adminCredential.hash
      );
    }

    if (!valid) {
      res.status(401).json({ ok: false, error: 'Incorrect administrator passcode.' });
      return;
    }
    res.json({ ok: true, token: issueSessionToken() });
  });

  // Protected admin routes
  app.get('/api/admin/enquiries', requireAdminAuth, (_req, res) => {
    res.json({ enquiries: clinicStore.enquiries });
  });

  app.patch('/api/admin/enquiries/:id', requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const status = req.body?.status;
    if (!['New', 'Contacted', 'Scheduled', 'Archived'].includes(status)) {
      res.status(400).json({ ok: false, error: 'Invalid status.' });
      return;
    }
    const item = clinicStore.enquiries.find((e) => e.id === id);
    if (!item) {
      res.status(404).json({ ok: false, error: 'Enquiry not found.' });
      return;
    }
    item.status = status;
    saveStore(clinicStore);
    res.json({ ok: true });
  });

  app.delete('/api/admin/enquiries/:id', requireAdminAuth, (req, res) => {
    const { id } = req.params;
    const before = clinicStore.enquiries.length;
    clinicStore.enquiries = clinicStore.enquiries.filter((e) => e.id !== id);
    if (clinicStore.enquiries.length === before) {
      res.status(404).json({ ok: false, error: 'Enquiry not found.' });
      return;
    }
    saveStore(clinicStore);
    res.json({ ok: true });
  });

  app.put('/api/admin/settings', requireAdminAuth, (req, res) => {
    const { openingHoursNotice, appointmentsPolicy, messengerUrl } = req.body || {};
    if (typeof openingHoursNotice === 'string') {
      clinicStore.settings.openingHoursNotice = openingHoursNotice.trim().slice(0, 400);
    }
    if (typeof appointmentsPolicy === 'string') {
      clinicStore.settings.appointmentsPolicy = appointmentsPolicy.trim().slice(0, 140);
    }
    if (typeof messengerUrl === 'string') {
      const trimmed = messengerUrl.trim();
      if (trimmed === '' || trimmed.startsWith('https://')) {
        clinicStore.settings.messengerUrl = trimmed.slice(0, 300);
      }
    }
    saveStore(clinicStore);
    res.json({ ok: true, settings: clinicStore.settings });
  });

  app.put('/api/admin/faqs', requireAdminAuth, (req, res) => {
    const incoming = req.body?.faqs;
    if (!Array.isArray(incoming)) {
      res.status(400).json({ ok: false, error: 'Invalid FAQs payload.' });
      return;
    }
    clinicStore.faqs = incoming
      .filter(
        (f) =>
          f &&
          typeof f.question === 'string' &&
          typeof f.answer === 'string' &&
          f.question.trim() &&
          f.answer.trim()
      )
      .map((f, idx) => ({
        id: typeof f.id === 'string' ? f.id : `faq-${idx + 1}`,
        category: f.category || 'Appointments',
        question: f.question.trim().slice(0, 200),
        answer: f.answer.trim().slice(0, 1200),
      }));
    saveStore(clinicStore);
    res.json({ ok: true, faqs: clinicStore.faqs });
  });

  // Vite dev middleware or production static build
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      const indexPath = path.resolve(distDir, 'index.html');
      let html = fs.readFileSync(indexPath, 'utf8');
      const seo = ROUTE_SEO[req.path];
      if (seo) {
        html = html.replace(
          /<title>.*?<\/title>/,
          `<title>${escapeHtmlAttr(seo.title)}</title>`
        );
        html = html.replace(
          /<meta\s+name="description"\s+content=".*?"\s*\/>/,
          `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
        );
      }
      const gscToken = process.env.VITE_GSC_VERIFICATION;
      const gscMeta = gscToken
        ? `<meta name="google-site-verification" content="${escapeHtmlAttr(gscToken)}" />`
        : '';
      html = html.replace('<!--SSR_HEAD_META-->', gscMeta);
      res.status(200).type('html').send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ray Kenna Physical Therapy server listening on port ${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

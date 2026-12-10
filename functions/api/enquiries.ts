interface PagesContext {
  request: Request;
  env: Record<string, string | undefined>;
}

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object') {
    return Response.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 });
  }

  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return Response.json({ ok: false, error: 'Submission could not be verified.' }, { status: 400 });
  }
  if (typeof body.formStartedAt === 'number' && Date.now() - body.formStartedAt < 800) {
    return Response.json(
      { ok: false, error: 'Please review the form before submitting.' },
      { status: 400 }
    );
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const telephone = typeof body.telephone === 'string' ? body.telephone.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const preferredDate = typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
  const preferredContactMethod = body.preferredContactMethod === 'Email' ? 'Email' : 'Telephone';
  const treatmentPreference =
    typeof body.treatmentPreference === 'string' ? body.treatmentPreference.trim().slice(0, 100) : '';
  const privacyAccepted = body.privacyAccepted === true;

  if (fullName.length < 2 || fullName.length > 100) {
    return Response.json(
      { ok: false, error: 'Please provide your full name (2–100 characters).' },
      { status: 400 }
    );
  }
  if (!/^[+\d\s().-]{7,24}$/.test(telephone)) {
    return Response.json(
      { ok: false, error: 'Please provide a valid telephone number.' },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return Response.json(
      { ok: false, error: 'Please provide a valid email address.' },
      { status: 400 }
    );
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    return Response.json(
      { ok: false, error: 'Please choose a valid preferred appointment date.' },
      { status: 400 }
    );
  }
  if (!privacyAccepted) {
    return Response.json(
      { ok: false, error: 'Privacy acknowledgement is required.' },
      { status: 400 }
    );
  }

  const id = crypto.randomUUID();
  const referenceId = `RK-${id.slice(0, 6).toUpperCase()}`;

  if (env.ENQUIRY_WEBHOOK_URL) {
    try {
      await fetch(env.ENQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          referenceId,
          fullName,
          telephone,
          email,
          preferredDate,
          preferredContactMethod,
          treatmentPreference,
          createdAt: new Date().toISOString(),
        }),
      });
    } catch {
      // Do not fail user acknowledgement if optional webhook fails
    }
  }

  return Response.json(
    {
      ok: true,
      referenceId,
      message:
        'Thank you. Your enquiry has been recorded and will be reviewed by Ray Kenna Physical Therapy. Your appointment is not confirmed until the clinic contacts you directly.',
    },
    { status: 201 }
  );
};

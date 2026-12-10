import { CLINIC_INFO } from './clinicConfig';

export interface ArticleData {
  slug: string;
  title: string;
  category: 'First Visit & Care' | 'Treatment Guides' | 'Back & Neck' | 'Sports Recovery';
  readTime: string;
  reviewStatus: string;
  summary: string;
  image: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  referencesNote: string;
}

export const ARTICLES: ArticleData[] = [
  {
    slug: 'what-to-expect-first-physical-therapy-appointment',
    title: 'What to Expect at Your First Physical Therapy Appointment',
    category: 'First Visit & Care',
    readTime: '3 min read',
    reviewStatus: 'Draft for practitioner review prior to publication',
    summary: 'How an initial movement check works, what to wear, and how care is planned.',
    image: CLINIC_INFO.images.clinicInterior,
    keyTakeaways: [
      'Begins with listening to your symptom history and daily movement goals.',
      'Structured movement testing identifies sensitive or restricted tissues.',
      'Treatment proceeds only after clear explanation and consent.',
    ],
    sections: [
      {
        heading: '1. Listening & Screening',
        paragraphs: [
          'Your visit opens with a calm conversation covering symptom onset, daily posture or sport demands, and general health screening.',
        ],
      },
      {
        heading: '2. Physical Movement Check',
        paragraphs: [
          'Ray Kenna observes joint range, strength, and local tenderness—advising GP or medical review if imaging or specialist input is safer first.',
        ],
      },
      {
        heading: '3. Practical Next Steps',
        paragraphs: [
          'Together you agree on suitable hands-on techniques and realistic movement pacing between visits.',
        ],
      },
    ],
    referencesNote: 'General patient education prepared for review by Ray Kenna.',
  },
  {
    slug: 'understanding-shockwave-therapy',
    title: 'Understanding Shockwave Therapy',
    category: 'Treatment Guides',
    readTime: '3 min read',
    reviewStatus: 'Draft for practitioner review prior to publication',
    summary: 'How acoustic shockwave pulses support persistent tendon care alongside graded exercise.',
    image: CLINIC_INFO.images.shockwave,
    keyTakeaways: [
      'Uses controlled acoustic pressure waves—not electrical shocks.',
      'Commonly paired with progressive tendon strengthening.',
      'Requires screening for pregnancy, anticoagulants, or recent local injections.',
    ],
    sections: [
      {
        heading: 'Acoustic Pressure Waves',
        paragraphs: [
          'Extracorporeal shockwave therapy delivers calibrated acoustic taps through a handheld probe to stimulate local tissue response in stubborn tendon presentations.',
        ],
      },
      {
        heading: 'Pairing With Load',
        paragraphs: [
          'Tendons adapt best when acoustic therapy complements sensible load progression rather than replacing exercise.',
        ],
      },
    ],
    referencesNote: 'Educational guide subject to practitioner review.',
  },
  {
    slug: 'what-is-dry-needling',
    title: 'What Is Dry Needling?',
    category: 'Treatment Guides',
    readTime: '3 min read',
    reviewStatus: 'Draft for practitioner review prior to publication',
    summary: 'Sterile single-use myofascial trigger-point needling explained simply.',
    image: CLINIC_INFO.images.dryNeedling,
    keyTakeaways: [
      'Targets sensitive myofascial trigger points with sterile single-use needles.',
      'Grounded in musculoskeletal anatomy rather than traditional acupuncture.',
      'Explicit consent and medical screening come first.',
    ],
    sections: [
      {
        heading: 'Myofascial Trigger Points',
        paragraphs: [
          'Overloaded muscle bands can harbour taut tender knots. Very fine solid filament needles gently stimulate those points to encourage local muscular relaxation.',
        ],
      },
      {
        heading: 'Sensations & Hygiene',
        paragraphs: [
          'A brief local twitch lasting moments is common. Every needle is sterile, single-use, and safely disposed of immediately.',
        ],
      },
    ],
    referencesNote: 'General patient information prepared for practitioner review.',
  },
  {
    slug: 'physical-therapy-and-sports-injury-recovery',
    title: 'Physical Therapy and Sports Injury Recovery',
    category: 'Sports Recovery',
    readTime: '4 min read',
    reviewStatus: 'Draft for practitioner review prior to publication',
    summary: 'Bridging the gap between pain settling and safe return to Donegal sport.',
    image: CLINIC_INFO.images.sportsRehab,
    keyTakeaways: [
      'Assessment clarifies tissue involvement and safe training load.',
      'Complete rest alone rarely rebuilds match or road resilience.',
      'Progression checks strength, control, and next-day comfort.',
    ],
    sections: [
      {
        heading: 'Matching Tissue Capacity to Sport',
        paragraphs: [
          'Whether playing rugby or running coastal roads, returning safely requires rebuilding local strength and movement control—not simply waiting until pain fades at rest.',
        ],
      },
      {
        heading: 'Phased Return to Activity',
        paragraphs: [
          'Rehabilitation moves through calming irritability, restoring joint range, progressive strengthening, and controlled sport-specific drills.',
        ],
      },
    ],
    referencesNote: 'Educational sports rehab overview; individual pacing confirmed at assessment.',
  },
  {
    slug: 'understanding-remedial-massage-therapy',
    title: 'Understanding Remedial Massage Therapy',
    category: 'Treatment Guides',
    readTime: '3 min read',
    reviewStatus: 'Draft for practitioner review prior to publication',
    summary: 'Assessment-guided soft-tissue work for postural tension and athletic recovery.',
    image: CLINIC_INFO.images.remedialMassage,
    keyTakeaways: [
      'Focuses on specific overloaded muscle and fascial structures.',
      'Pressure remains collaborative and comfortable throughout.',
      'Supports mobility alongside regular movement habits.',
    ],
    sections: [
      {
        heading: 'Targeted Soft-Tissue Release',
        paragraphs: [
          'Unlike uniform spa massage, remedial sessions adapt depth and technique to areas restricted by driving, desk posture, or training load.',
        ],
      },
      {
        heading: 'Communication First',
        paragraphs: [
          'Effective release never requires enduring sharp pain; pressure adjusts immediately to your feedback.',
        ],
      },
    ],
    referencesNote: 'Prepared for review by Ray Kenna Physical Therapy.',
  },
  {
    slug: 'when-to-seek-help-for-persistent-back-discomfort',
    title: 'When Should You Seek Help for Persistent Back Discomfort?',
    category: 'Back & Neck',
    readTime: '3 min read',
    reviewStatus: 'Draft for practitioner review prior to publication',
    summary: 'Distinguishing everyday mechanical stiffness from symptoms needing prompt care.',
    image: CLINIC_INFO.images.heroStudio,
    keyTakeaways: [
      'Gentle walking often helps brief mechanical stiffness settle.',
      'Seek assessment if symptoms linger beyond two weeks or repeatedly flare.',
      'Urgent neurological red flags require immediate medical attention.',
    ],
    sections: [
      {
        heading: 'Everyday Stiffness vs. Persistent Patterns',
        paragraphs: [
          'When back stiffness disrupts sleep, limits work, or keeps returning, structured assessment clarifies mechanical drivers and safe movement options.',
        ],
      },
      {
        heading: 'Red-Flag Awareness',
        paragraphs: [
          'Seek urgent medical care—not a routine clinic enquiry—for saddle numbness, bladder/bowel changes, progressive leg weakness, fever, or major trauma.',
        ],
      },
    ],
    referencesNote: 'Aligned with standard red-flag awareness guidance; pending practitioner sign-off.',
  },
  {
    slug: 'returning-to-exercise-after-an-injury',
    title: 'Returning to Exercise After an Injury',
    category: 'Sports Recovery',
    readTime: '3 min read',
    reviewStatus: 'Draft for practitioner review prior to publication',
    summary: 'Steadily rebuilding running, golf, or gym load without avoidable flare-ups.',
    image: CLINIC_INFO.images.donegalRunner,
    keyTakeaways: [
      'Sudden jumps in mileage or intensity commonly provoke tendon setbacks.',
      'Monitor next-morning stiffness rather than judging only during warm-up.',
      'Build consistency before speed or heavy weight.',
    ],
    sections: [
      {
        heading: 'Gradual Load Progression',
        paragraphs: [
          'Fitness often returns faster than tendon resilience. Increasing distance or load in measured steps protects healing tissue.',
        ],
      },
      {
        heading: 'The 24-Hour Check',
        paragraphs: [
          'Mild settling awareness differs from escalating next-morning stiffness—use the 24-hour response to guide your next session.',
        ],
      },
    ],
    referencesNote: 'General educational guidance; consult a qualified practitioner for personal injury care.',
  },
  {
    slug: 'understanding-physical-therapy-assessments',
    title: 'Understanding Physical Therapy Assessments',
    category: 'First Visit & Care',
    readTime: '3 min read',
    reviewStatus: 'Draft for practitioner review prior to publication',
    summary: 'Why structured differential screening always comes before hands-on treatment.',
    image: CLINIC_INFO.images.differentialDiagnosis,
    keyTakeaways: [
      'Overlapping symptoms can stem from joints, tendons, or referred sources.',
      'Structured testing replaces guesswork.',
      'Screens early for signs needing GP or specialist review.',
    ],
    sections: [
      {
        heading: 'Looking Beyond the Sore Spot',
        paragraphs: [
          'Hip stiffness can load the lower back, while neck mobility often influences shoulder comfort. Assessing surrounding regions reveals the full mechanical picture.',
        ],
      },
      {
        heading: 'Patient Safety & Referral',
        paragraphs: [
          'Differential screening ensures hands-on care proceeds only when safe and appropriate.',
        ],
      },
    ],
    referencesNote: 'Educational guide prepared for practitioner review.',
  },
];

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

import { CLINIC_INFO } from './clinicConfig';

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface TreatmentData {
  slug: string;
  path: string;
  indexLabel: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  heroSubheading: string;
  image: string;
  imageCaption: string;
  overview: string[];
  whatItInvolves: string[];
  commonReasons: string[];
  potentialBenefits: string[];
  limitationsAndPrecautions: string[];
  whatPatientsMayExpect: string[];
  faqs: TreatmentFAQ[];
  relatedSlugs: string[];
}

export const TREATMENTS: TreatmentData[] = [
  {
    slug: 'physical-therapy',
    path: '/treatments/physical-therapy',
    indexLabel: '01',
    title: 'I.I.P.T. Physical Therapy',
    shortTitle: 'I.I.P.T. Physical Therapy',
    seoTitle: 'I.I.P.T. Physical Therapy in Letterkenny | Ray Kenna Physical Therapy',
    seoDescription:
      'Individualised I.I.P.T. physical therapy and hands-on musculoskeletal care in Letterkenny, Co. Donegal.',
    summary: 'Hands-on joint mobilisation, soft-tissue care, and guided movement planning.',
    heroSubheading:
      'Personalised musculoskeletal therapy focused on restoring comfortable movement and daily function.',
    image: CLINIC_INFO.images.manualTherapy,
    imageCaption: 'Illustrative clinical manual assessment.',
    overview: [
      'Structured musculoskeletal evaluation paired with hands-on care tailored to your movement goals.',
      'Sessions adapt to posture, joint mobility, and muscular balance observed at each visit.',
    ],
    whatItInvolves: [
      'Symptom discussion & activity history.',
      'Focused joint and movement screening.',
      'Targeted manual therapy & soft-tissue mobilisation.',
      'Practical home movement pacing advice.',
    ],
    commonReasons: [
      'Back, neck, or shoulder discomfort',
      'Restricted joint range of motion',
      'Soft-tissue strains or sprains',
      'Work or sport movement stiffness',
    ],
    potentialBenefits: [
      'Supports joint mobility and muscular coordination.',
      'Clarifies mechanical contributors to discomfort without promising set timelines.',
    ],
    limitationsAndPrecautions: [
      'Suitability depends on individual assessment; acute trauma or red-flag symptoms require medical evaluation.',
      'Brief mild post-session soreness may settle within 24–48 hours.',
    ],
    whatPatientsMayExpect: [
      'Clear explanation of findings before any treatment begins, with continuous comfort check-ins.',
    ],
    faqs: [
      {
        question: 'Do I need a GP referral for I.I.P.T. Physical Therapy?',
        answer:
          'You may contact the clinic directly to enquire. Bring any recent scan reports or GP notes if helpful.',
      },
      {
        question: 'Is physical therapy the same as chartered physiotherapy?',
        answer:
          'Ray Kenna Physical Therapy operates as a physical therapy clinic, not a CORU-registered physiotherapy practice. Onward medical referral is advised whenever indicated.',
      },
    ],
    relatedSlugs: ['differential-diagnosis', 'remedial-massage-therapy', 'dry-needling'],
  },
  {
    slug: 'shockwave-therapy',
    path: '/treatments/shockwave-therapy',
    indexLabel: '02',
    title: 'Shockwave Therapy',
    shortTitle: 'Shockwave Therapy',
    seoTitle: 'Shockwave Therapy in Letterkenny, Donegal | Ray Kenna Physical Therapy',
    seoDescription:
      'Non-invasive extracorporeal shockwave therapy for persistent tendon-related discomfort in Letterkenny, Co. Donegal.',
    summary: 'Non-invasive acoustic wave pulses for stubborn tendon and soft-tissue discomfort.',
    heroSubheading:
      'Targeted acoustic pressure therapy used selectively alongside graded loading after assessment.',
    image: CLINIC_INFO.images.shockwave,
    imageCaption: 'Illustrative shockwave therapy clinical suite.',
    overview: [
      'Extracorporeal shockwave therapy delivers calibrated acoustic pressure waves through a handheld applicator.',
      'Commonly considered when persistent tendon complaints have been slow to settle with rest alone.',
    ],
    whatItInvolves: [
      'Contraindication screening & regional assessment.',
      'Conductive gel application and measured acoustic pulses.',
      'Pairing with progressive strengthening and load advice.',
    ],
    commonReasons: [
      'Achilles tendon discomfort',
      'Plantar heel discomfort',
      'Lateral elbow tendon symptoms',
      'Patellar or rotator cuff tendon complaints',
    ],
    potentialBenefits: [
      'Non-surgical outpatient option that may help desensitise stubborn tendon regions alongside active rehab.',
    ],
    limitationsAndPrecautions: [
      'Not suitable during pregnancy, over blood-clotting disorders, anticoagulants, local infection, open wounds, or recent steroid injections.',
      'Pulses feel brisk over tender areas; intensity is tailored to tolerance.',
    ],
    whatPatientsMayExpect: [
      'Focused pulse application within a broader visit, followed by activity pacing guidance.',
    ],
    faqs: [
      {
        question: 'Does shockwave therapy hurt?',
        answer:
          'You feel rapid tapping pulses that may feel tender on sensitive tendons; intensity is adjusted immediately to keep it tolerable.',
      },
      {
        question: 'Is it used for fresh acute sprains?',
        answer:
          'It is typically considered for persistent tendon presentations rather than immediate acute injuries.',
      },
    ],
    relatedSlugs: ['physical-therapy', 'differential-diagnosis', 'faradic-electrotherapy'],
  },
  {
    slug: 'faradic-electrotherapy',
    path: '/treatments/faradic-electrotherapy',
    indexLabel: '03',
    title: 'Faradic Electrotherapy',
    shortTitle: 'Faradic Electrotherapy',
    seoTitle: 'Faradic Electrotherapy in Donegal | Ray Kenna Physical Therapy',
    seoDescription:
      'Targeted Faradic electrical muscle stimulation supporting neuromuscular activation in Letterkenny, Donegal.',
    summary: 'Controlled electrical muscle stimulation supporting neuromuscular activation.',
    heroSubheading:
      'Low-frequency surface stimulation used selectively to assist muscle contraction during early recovery.',
    image: CLINIC_INFO.images.faradic,
    imageCaption: 'Illustrative Faradic quadriceps electrode placement.',
    overview: [
      'Delivers short-duration electrical pulses through clean surface electrodes to encourage controlled skeletal muscle contraction.',
      'Used as a supportive adjunct alongside active strengthening exercises.',
    ],
    whatItInvolves: [
      'Safety screening for electrical contraindications.',
      'Targeted surface electrode placement over specific muscles.',
      'Gradual calibration to produce a comfortable rhythmic contraction.',
    ],
    commonReasons: [
      'Inhibited muscle activation after immobilisation or injury',
      'Neuromuscular re-education during staged rehab',
      'Supporting local circulation and muscle recruitment',
    ],
    potentialBenefits: [
      'Helps re-establish awareness of muscle firing when voluntary contraction feels difficult.',
    ],
    limitationsAndPrecautions: [
      'Contraindicated over pacemakers, implanted electronic devices, anterior neck/chest cardiac histories, broken/numb skin, or pelvic/abdominal areas during pregnancy.',
      'Complements rather than replaces progressive active exercise.',
    ],
    whatPatientsMayExpect: [
      'A gentle rhythmic tingling and muscle squeeze adjusted strictly to your comfort.',
    ],
    faqs: [
      {
        question: 'What does Faradic stimulation feel like?',
        answer:
          'A firm, rhythmic tingling and gentle muscle tightening that stops immediately if dialled down.',
      },
      {
        question: 'Can anyone have electrotherapy?',
        answer:
          'No—patients with pacemakers, specific cardiac devices, or altered sensation require alternative physical therapy options.',
      },
    ],
    relatedSlugs: ['physical-therapy', 'shockwave-therapy', 'differential-diagnosis'],
  },
  {
    slug: 'remedial-massage-therapy',
    path: '/treatments/remedial-massage-therapy',
    indexLabel: '04',
    title: 'Remedial Massage Therapy',
    shortTitle: 'Remedial Massage',
    seoTitle: 'Remedial Massage Therapy Letterkenny | Ray Kenna Physical Therapy',
    seoDescription:
      'Targeted remedial massage therapy in Letterkenny, Co. Donegal for muscle tension, posture strain, and recovery.',
    summary: 'Assessment-guided soft-tissue therapy for muscle tension, stiffness, and recovery.',
    heroSubheading:
      'Purposeful soft-tissue release tailored to work posture, training load, and comfortable joint motion.',
    image: CLINIC_INFO.images.remedialMassage,
    imageCaption: 'Illustrative upper-back and shoulder remedial massage.',
    overview: [
      'Targets overloaded muscles, fascia, and tendons contributing to stiffness or local discomfort.',
      'Guided by movement checks rather than a generic relaxation sequence.',
    ],
    whatItInvolves: [
      'Quick movement check of tight muscle groups.',
      'Myofascial release, trigger-point pressure, and assisted stretching.',
      'Continuous pressure adjustment to patient feedback.',
    ],
    commonReasons: [
      'Neck, upper-back, and shoulder postural tightness',
      'Post-training muscle soreness in runners or rugby players',
      'Restricted soft-tissue extensibility',
    ],
    potentialBenefits: [
      'Helps ease perceived muscle tightness and supports comfortable movement alongside active exercise.',
    ],
    limitationsAndPrecautions: [
      'Avoided over acute muscle tears, DVT risks, active infection, fever, or fragile skin.',
      'Temporary mild tenderness can occasionally follow deeper soft-tissue work.',
    ],
    whatPatientsMayExpect: [
      'Respectful draping, calm warmth, and practical mobility advice afterward.',
    ],
    faqs: [
      {
        question: 'How does remedial massage differ from spa massage?',
        answer:
          'It targets specific anatomical areas linked to stiffness or training load following movement checks.',
      },
      {
        question: 'Does it have to hurt to help?',
        answer:
          'No. Pressure stays collaborative and comfortable throughout your session.',
      },
    ],
    relatedSlugs: ['physical-therapy', 'dry-needling', 'shockwave-therapy'],
  },
  {
    slug: 'dry-needling',
    path: '/treatments/dry-needling',
    indexLabel: '05',
    title: 'Dry Needling',
    shortTitle: 'Dry Needling',
    seoTitle: 'Dry Needling in Letterkenny, Donegal | Ray Kenna Physical Therapy',
    seoDescription:
      'Sterile single-use myofascial dry needling in Letterkenny, Co. Donegal for trigger-point tension.',
    summary: 'Sterile single-use filament needling targeting myofascial trigger points.',
    heroSubheading:
      'Precision myofascial needling used selectively with consent to address taut muscular bands.',
    image: CLINIC_INFO.images.dryNeedling,
    imageCaption: 'Illustrative sterile single-use dry needling clinical tray.',
    overview: [
      'Uses very fine, sterile, single-use solid needles placed into localised myofascial trigger points.',
      'Grounded in modern anatomical and neurophysiological principles.',
    ],
    whatItInvolves: [
      'Palpation to locate trigger points and verify anatomical safety.',
      'Skin prep and single-use sterile needle insertion.',
      'Immediate clinical sharps disposal.',
    ],
    commonReasons: [
      'Stubborn neck, shoulder, lumbar, or gluteal trigger points',
      'Local calf or hamstring tightness resistant to manual work',
      'Adjunct support alongside graded exercise',
    ],
    potentialBenefits: [
      'May reduce local trigger-point sensitivity so rehabilitative movement feels easier.',
    ],
    limitationsAndPrecautions: [
      'Requires explicit consent and screening for anticoagulants, bleeding disorders, needle phobia, infection, or pregnancy.',
      'Mild brief post-needling ache or small bruising can occur.',
    ],
    whatPatientsMayExpect: [
      'A brief local muscle twitch lasting moments, with full option to stop or switch to manual techniques anytime.',
    ],
    faqs: [
      {
        question: 'Is dry needling the same as acupuncture?',
        answer:
          'No—dry needling targets musculoskeletal trigger points based on modern anatomy rather than traditional meridian frameworks.',
      },
      {
        question: 'Are needles ever reused?',
        answer:
          'Never. Every needle is sterile, individually sealed, single-use only, and disposed of immediately.',
      },
    ],
    relatedSlugs: ['physical-therapy', 'remedial-massage-therapy', 'differential-diagnosis'],
  },
  {
    slug: 'differential-diagnosis',
    path: '/treatments/differential-diagnosis',
    indexLabel: '06',
    title: 'Differential Diagnosis',
    shortTitle: 'Differential Diagnosis',
    seoTitle: 'Musculoskeletal Assessment & Differential Diagnosis | Ray Kenna Physical Therapy',
    seoDescription:
      'Structured musculoskeletal screening and differential diagnosis in Letterkenny to identify mechanical drivers and safe next steps.',
    summary: 'Structured clinical screening to clarify mechanical drivers and safe next steps.',
    heroSubheading:
      'Thorough movement and symptom evaluation determining whether physical therapy or GP referral is safest.',
    image: CLINIC_INFO.images.differentialDiagnosis,
    imageCaption: 'Illustrative knee and hip joint assessment.',
    overview: [
      'Joints, tendons, muscles, and nerves can produce overlapping discomfort.',
      'Differential diagnosis systematically evaluates history and movement to guide safe next steps.',
    ],
    whatItInvolves: [
      'Symptom history & general health red-flag screening.',
      'Active, passive, resisted, and orthopaedic testing.',
      'Clear explanation of impressions or GP referral advice.',
    ],
    commonReasons: [
      'Unclear shoulder, hip, knee, or back discomfort',
      'Radiating symptoms needing careful screening',
      'Recurring sports injuries needing clear direction',
    ],
    potentialBenefits: [
      'Replaces guesswork with reasoned assessment and prioritises patient safety.',
    ],
    limitationsAndPrecautions: [
      'Does not replace medical diagnosis or diagnostic imaging (X-ray, MRI) from a doctor when indicated.',
      'Red-flag symptoms require urgent medical care.',
    ],
    whatPatientsMayExpect: [
      'Plain-English clarity on every test and honest guidance if medical review should come first.',
    ],
    faqs: [
      {
        question: 'Can the clinic order MRI scans or prescribe medication?',
        answer:
          'No. Imaging and prescriptions are arranged via your GP or medical specialist; Ray Kenna will advise you whenever medical review appears helpful.',
      },
      {
        question: 'Is assessment included in a first visit?',
        answer:
          'Yes—differential screening forms part of every initial consultation.',
      },
    ],
    relatedSlugs: ['physical-therapy', 'shockwave-therapy', 'dry-needling'],
  },
];

export function getTreatmentBySlug(slug: string): TreatmentData | undefined {
  return TREATMENTS.find((t) => t.slug === slug);
}

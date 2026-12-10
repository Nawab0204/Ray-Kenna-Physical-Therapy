export interface FAQItem {
  id: string;
  category: 'Appointments' | 'Treatments' | 'Clinic & Access' | 'Payments';
  question: string;
  answer: string;
}

export const CLINIC_FAQS: FAQItem[] = [
  {
    id: 'arrange-appointment',
    category: 'Appointments',
    question: 'How do I arrange an appointment?',
    answer:
      'Appointments are recommended. You can submit an appointment enquiry online using the clinic form, call +353 87 996 4294 directly, or email rayjkenna@gmail.com. Submitting an online enquiry sends your request to the clinic; your appointment time is confirmed once Ray Kenna responds.',
  },
  {
    id: 'initial-assessment',
    category: 'Appointments',
    question: 'What happens during an initial assessment?',
    answer:
      'Your first visit typically includes a focused conversation about your symptoms, relevant history, and daily or sporting demands, followed by a physical movement assessment. Ray Kenna will explain the findings clearly and discuss suitable options—or advise medical referral if appropriate—before beginning any treatment.',
  },
  {
    id: 'what-is-shockwave',
    category: 'Treatments',
    question: 'What is shockwave therapy?',
    answer:
      'Shockwave therapy is a non-invasive treatment that delivers controlled acoustic pulses to targeted soft-tissue or tendon areas via a handheld applicator. It is commonly considered following assessment for persistent tendon-related discomfort and is paired with sensible load management.',
  },
  {
    id: 'what-is-dry-needling',
    category: 'Treatments',
    question: 'What is dry needling?',
    answer:
      'Dry needling uses very fine, sterile, single-use solid filament needles placed into specific myofascial trigger points within taut muscle bands. It is used selectively with your consent to help ease local muscular tightness alongside physical therapy.',
  },
  {
    id: 'what-to-bring',
    category: 'Appointments',
    question: 'What should I bring to an appointment?',
    answer:
      'Wear loose, comfortable clothing (such as shorts or a short-sleeved top depending on the area being assessed) so movement can be observed comfortably. If you have any GP letters, scan reports, or a list of current medications, bringing them along can be helpful.',
  },
  {
    id: 'wheelchair-accessible',
    category: 'Clinic & Access',
    question: 'Is the clinic wheelchair accessible?',
    answer:
      'Yes. The clinic at 2 Woodlands Grove, Woodland, Letterkenny (F92 R82T) provides a wheelchair-accessible car park, wheelchair-accessible entrance, wheelchair-accessible toilet, and general toilet facilities. If you have any specific access requirements, please mention them when arranging your visit.',
  },
  {
    id: 'payment-methods',
    category: 'Payments',
    question: 'What payment methods are accepted?',
    answer:
      'The clinic accepts credit cards, debit cards, and NFC mobile payments (such as Apple Pay and Google Pay). Please confirm fee details directly with the clinic when arranging your appointment.',
  },
  {
    id: 'which-treatment-suitable',
    category: 'Treatments',
    question: 'How do I know which treatment is suitable?',
    answer:
      'You do not need to select a specific modality in advance. During your initial assessment, Ray Kenna evaluates your movement and symptoms and recommends the most appropriate approach—whether I.I.P.T. physical therapy, remedial massage, dry needling, shockwave therapy, electrotherapy, or onward medical advice.',
  },
];

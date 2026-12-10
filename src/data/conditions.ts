export interface ConditionItem {
  id: string;
  title: string;
  category: 'Spine & Posture' | 'Upper Limb' | 'Lower Limb & Tendon' | 'Sports & Activity';
  summary: string;
  considerations: string;
  commonModalities: string[];
}

export const CONDITIONS: ConditionItem[] = [
  {
    id: 'back-discomfort',
    title: 'Back Discomfort',
    category: 'Spine & Posture',
    summary:
      'Lower-back stiffness, mechanical lumbar ache, or muscular guarding linked to lifting, prolonged sitting, or physical load.',
    considerations:
      'Assessment checks spinal movement, hip mobility, and neurological screening to rule out red flags before manual care.',
    commonModalities: ['I.I.P.T. Physical Therapy', 'Differential Diagnosis', 'Remedial Massage Therapy'],
  },
  {
    id: 'neck-shoulder',
    title: 'Neck & Shoulder Discomfort',
    category: 'Upper Limb',
    summary:
      'Cervical stiffness, upper-trapezius tension, or rotator-cuff sensitivity affecting overhead reach, driving, or desk work.',
    considerations:
      'Evaluation distinguishes local shoulder mechanics from referred cervical stiffness.',
    commonModalities: ['I.I.P.T. Physical Therapy', 'Dry Needling', 'Remedial Massage Therapy'],
  },
  {
    id: 'sports-injuries',
    title: 'Sports Injuries',
    category: 'Sports & Activity',
    summary:
      'Hamstring, groin, ankle, or contact-related soft-tissue strains experienced in rugby, running, golf, Gaelic games, or gym training.',
    considerations:
      'Graded load progression and movement symmetry are reviewed before returning to full training intensity.',
    commonModalities: ['Differential Diagnosis', 'I.I.P.T. Physical Therapy', 'Faradic Electrotherapy'],
  },
  {
    id: 'muscle-tension',
    title: 'Muscle Tension',
    category: 'Spine & Posture',
    summary:
      'Persistent myofascial tightness and trigger-point sensitivity across the back, calves, hips, or shoulders.',
    considerations:
      'Addresses both local soft-tissue tightness and underlying workload or postural contributors.',
    commonModalities: ['Remedial Massage Therapy', 'Dry Needling', 'I.I.P.T. Physical Therapy'],
  },
  {
    id: 'joint-discomfort',
    title: 'Joint Discomfort',
    category: 'Upper Limb',
    summary:
      'Mechanical stiffness or movement restriction around the knee, hip, ankle, shoulder, or elbow during daily tasks.',
    considerations:
      'Joint range, stability, and surrounding muscular support are assessed carefully.',
    commonModalities: ['Differential Diagnosis', 'I.I.P.T. Physical Therapy'],
  },
  {
    id: 'reduced-mobility',
    title: 'Reduced Mobility',
    category: 'Spine & Posture',
    summary:
      'Gradual loss of comfortable reach, stride length, or spinal rotation limiting work, hobbies, or active living.',
    considerations:
      'Focuses on restoring practical movement confidence through hands-on work and pacing.',
    commonModalities: ['I.I.P.T. Physical Therapy', 'Remedial Massage Therapy'],
  },
  {
    id: 'tendon-symptoms',
    title: 'Tendon-Related Symptoms',
    category: 'Lower Limb & Tendon',
    summary:
      'Load-sensitive discomfort around the Achilles tendon, plantar heel, patellar tendon, or lateral elbow.',
    considerations:
      'Persistent tendon presentations are assessed for load tolerance and suitability for shockwave or graded rehab.',
    commonModalities: ['Shockwave Therapy', 'Differential Diagnosis', 'I.I.P.T. Physical Therapy'],
  },
  {
    id: 'exercise-injuries',
    title: 'Exercise-Related Injuries',
    category: 'Sports & Activity',
    summary:
      'Overuse discomfort arising from sudden increases in running mileage, strength training volume, or seasonal sport return.',
    considerations:
      'Reviews training load spikes, biomechanics, and staged recovery milestones.',
    commonModalities: ['I.I.P.T. Physical Therapy', 'Shockwave Therapy', 'Dry Needling'],
  },
];

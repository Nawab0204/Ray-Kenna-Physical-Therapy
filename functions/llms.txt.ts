import { CLINIC_INFO } from '../src/data/clinicConfig';
import { TREATMENTS } from '../src/data/treatments';

interface PagesContext {
  request: Request;
}

export const onRequestGet = async ({ request }: PagesContext): Promise<Response> => {
  const baseUrl = new URL(request.url).origin;
  const body = [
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
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

import { CLINIC_FAQS } from '../../../src/data/faqs';
import { ARTICLES } from '../../../src/data/articles';
import { CLINIC_INFO } from '../../../src/data/clinicConfig';

interface PagesContext {
  env: Record<string, string | undefined>;
}

export const onRequestGet = async ({ env }: PagesContext): Promise<Response> => {
  return Response.json({
    faqs: CLINIC_FAQS,
    articles: ARTICLES,
    settings: {
      openingHoursNotice: CLINIC_INFO.openingHoursNotice,
      appointmentsPolicy: CLINIC_INFO.appointmentsPolicy,
      messengerUrl: env.VITE_FACEBOOK_MESSENGER_URL || '',
    },
  });
};

import { CLINIC_INFO } from '../../../src/data/clinicConfig';

interface PagesContext {
  env: Record<string, string | undefined>;
}

export const onRequestGet = async ({ env }: PagesContext): Promise<Response> => {
  const apiKey = env.GOOGLE_PLACES_API_KEY;
  const placeId = env.GOOGLE_PLACE_ID;

  const suppliedSummary = {
    rating: CLINIC_INFO.reputation.googleRating,
    reviewCount: CLINIC_INFO.reputation.googleReviewCount,
    sourceNote: CLINIC_INFO.reputation.googleNote,
  };

  if (!apiKey || !placeId) {
    return Response.json({
      configured: false,
      placeUrl: CLINIC_INFO.mapsQueryUrl,
      writeReviewUrl: CLINIC_INFO.mapsQueryUrl,
      suppliedSummary,
    });
  }

  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
      placeId
    )}&fields=rating,user_ratings_total,reviews,url&key=${encodeURIComponent(apiKey)}`;
    const apiRes = await fetch(url);
    if (!apiRes.ok) {
      return Response.json({ configured: false, suppliedSummary });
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
      return Response.json({ configured: false, suppliedSummary });
    }

    return Response.json({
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
    return Response.json({ configured: false, suppliedSummary });
  }
};

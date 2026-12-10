import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ExternalLink, Info, Star } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicConfig';
import { SafeImage } from './SafeImage';

interface VerifiedGoogleReview {
  authorName: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
}

interface GoogleReviewsPayload {
  configured: boolean;
  placeUrl?: string;
  writeReviewUrl?: string;
  rating?: number;
  userRatingsTotal?: number;
  reviews?: VerifiedGoogleReview[];
  suppliedSummary: {
    rating: string;
    reviewCount: number;
    sourceNote: string;
  };
}

export const ReviewsSection: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [data, setData] = useState<GoogleReviewsPayload>({
    configured: false,
    suppliedSummary: {
      rating: CLINIC_INFO.reputation.googleRating,
      reviewCount: CLINIC_INFO.reputation.googleReviewCount,
      sourceNote: CLINIC_INFO.reputation.googleNote,
    },
  });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let mounted = true;
    fetch('/api/reviews/google')
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (mounted && payload) setData(payload);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const verifiedReviews = data.reviews && data.reviews.length > 0 ? data.reviews : [];
  const displayRating = data.configured && data.rating ? data.rating.toFixed(1) : data.suppliedSummary.rating;
  const displayCount =
    data.configured && typeof data.userRatingsTotal === 'number'
      ? data.userRatingsTotal
      : data.suppliedSummary.reviewCount;

  return (
    <section className="py-20 lg:py-24 bg-[#F7FAFC] border-b border-[#D9E6F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">
              Verified Reputation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071E34]">
              Trusted Locally in Letterkenny
            </h2>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              Supplied clinic records show a {displayRating}-star Google rating ({displayCount}{' '}
              reviews) and ~1,000 Facebook followers. Zero fabricated quotes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={data.placeUrl || CLINIC_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#071E34] px-5 py-3 text-xs font-semibold text-white hover:bg-[#0A5C99] transition-colors whitespace-nowrap"
              >
                <span>Read Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={data.writeReviewUrl || CLINIC_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D9E6F2] bg-white px-5 py-3 text-xs font-semibold text-[#071E34] hover:bg-[#EEF5FA] transition-colors whitespace-nowrap"
              >
                <span>Leave a Review</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-[#D9E6F2] bg-white p-6 space-y-3 shadow-[0_8px_24px_-16px_rgba(7,30,52,0.08)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0A5C99]">Google Rating</span>
                  <div className="flex items-center gap-0.5 text-[#0D9488]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold text-[#071E34] font-mono-tabular">
                    {displayRating}
                  </span>
                  <span className="text-sm text-[#475569]">
                    / 5.0 · {displayCount} {displayCount === 1 ? 'review' : 'reviews'}
                  </span>
                </div>
                <p className="text-xs text-[#475569] flex items-start gap-1.5 leading-relaxed">
                  <Info className="w-3.5 h-3.5 text-[#0A5C99] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {data.configured
                      ? 'Live verified data via Google Places API.'
                      : data.suppliedSummary.sourceNote}
                  </span>
                </p>
              </div>

              <div className="rounded-3xl border border-[#D9E6F2] bg-white p-6 space-y-3 shadow-[0_8px_24px_-16px_rgba(7,30,52,0.08)]">
                <span className="text-xs font-semibold text-[#0A5C99] block">
                  Facebook Community
                </span>
                <div>
                  <span className="font-display text-2xl font-bold text-[#071E34] block">
                    {CLINIC_INFO.reputation.facebookFollowers}
                  </span>
                  <span className="text-xs text-[#475569] mt-1 block">
                    {CLINIC_INFO.facebookPageName}
                  </span>
                </div>
                <a
                  href={CLINIC_INFO.facebookSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors"
                >
                  <span>Visit Facebook Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {verifiedReviews.length > 0 ? (
              <div className="rounded-3xl border border-[#D9E6F2] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold text-[#0A5C99]">
                    Verified Google Review ({activeIndex + 1} of {verifiedReviews.length})
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous review"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === 0 ? verifiedReviews.length - 1 : prev - 1
                        )
                      }
                      className="p-2 rounded-lg border border-[#D9E6F2] bg-[#F7FAFC] hover:bg-[#EEF5FA] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4 text-[#071E34]" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next review"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % verifiedReviews.length)
                      }
                      className="p-2 rounded-lg border border-[#D9E6F2] bg-[#F7FAFC] hover:bg-[#EEF5FA] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 text-[#071E34]" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#071E34] leading-relaxed">
                  “{verifiedReviews[activeIndex].text}”
                </p>
                <div className="text-xs text-[#475569] flex items-center gap-2">
                  <span className="font-semibold text-[#071E34]">
                    {verifiedReviews[activeIndex].authorName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{verifiedReviews[activeIndex].relativeTimeDescription}</span>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-[#D9E6F2] overflow-hidden grid grid-cols-1 sm:grid-cols-12 bg-white shadow-[0_8px_24px_-16px_rgba(7,30,52,0.08)]">
                <div className="sm:col-span-5 h-40 sm:h-auto">
                  <SafeImage
                    src={CLINIC_INFO.images.clinicInterior}
                    alt="Illustrative calm private healthcare waiting suite"
                    fallbackTitle="Clinic Atmosphere"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-center space-y-2">
                  <p className="font-display text-base font-bold text-[#071E34]">
                    Google Places Review Carousel Ready
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Genuine patient reviews populate automatically once Google Places credentials
                    are connected.
                  </p>
                  {!compact && (
                    <Link
                      to="/reviews"
                      className="inline-block text-xs font-semibold text-[#0A5C99] hover:underline pt-1"
                    >
                      Review policy →
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

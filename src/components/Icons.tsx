import { FeatureItem, OverviewSlide } from "../data/landingData";

export function CheckIcon({
  size = 15,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      className={className}
    >
      <path
        d="M16.25 5.625L8.125 13.75L4.375 10"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FeatureIcon({ type }: { type: FeatureItem["iconKey"] }) {
  switch (type) {
    case "slug":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "dashboard":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
          <rect x="13" y="3" width="8" height="5" rx="2" stroke="currentColor" strokeWidth="2" />
          <rect x="13" y="10" width="8" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "students":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
          <path
            d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "attendance":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fees":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="2.5" stroke="currentColor" strokeWidth="2" />
          <path d="M2 10h20M7 15h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "madarsah":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M2 6.5A2.5 2.5 0 0 1 4.5 4H12v16H4.5A2.5 2.5 0 0 0 2 22V6.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M22 6.5A2.5 2.5 0 0 0 19.5 4H12v16h7.5A2.5 2.5 0 0 1 22 22V6.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function SlideIllustration({
  type,
}: {
  type: OverviewSlide["illustrationKey"];
}) {
  switch (type) {
    case "campus":
      return (
        <svg width="80" height="54" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <rect x="10" y="20" width="60" height="28" rx="4" fill="#FFF1E8" stroke="#FF6A13" strokeWidth="1.5" />
          <path d="M40 8L68 20H12L40 8Z" fill="#FF6A13" />
          <rect x="20" y="27" width="9" height="10" rx="1.5" fill="#FFFFFF" stroke="#FF6A13" strokeWidth="1.2" />
          <rect x="35.5" y="28" width="9" height="20" rx="1.5" fill="#111111" />
          <rect x="51" y="27" width="9" height="10" rx="1.5" fill="#FFFFFF" stroke="#FF6A13" strokeWidth="1.2" />
          <circle cx="40" cy="14" r="2" fill="#FFFFFF" />
        </svg>
      );
    case "attendance":
      return (
        <svg width="80" height="54" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <rect x="12" y="8" width="56" height="38" rx="5" fill="#FFF1E8" stroke="#FF6A13" strokeWidth="1.5" />
          <rect x="18" y="16" width="12" height="12" rx="3" fill="#FF6A13" />
          <path d="M21 22L23.2 24.2L27.5 19.8" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="35" y="17" width="26" height="4" rx="2" fill="#111111" />
          <rect x="35" y="24" width="18" height="3" rx="1.5" fill="#C4B9AF" />
          <rect x="18" y="33" width="43" height="6" rx="3" fill="#FFFFFF" stroke="#FFD8C2" strokeWidth="1" />
          <rect x="18" y="33" width="33" height="6" rx="3" fill="#FF6A13" />
        </svg>
      );
    case "madarsah":
      return (
        <svg width="80" height="54" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <path d="M40 10C30 10 22 18 22 28H58C58 18 50 10 40 10Z" fill="#FFF1E8" stroke="#FF6A13" strokeWidth="1.5" />
          <path d="M40 6V10" stroke="#FF6A13" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16 28H64V44H16V28Z" fill="#FFFFFF" stroke="#111111" strokeWidth="1.5" />
          <path d="M28 44V34C28 31.8 29.8 30 32 30C34.2 30 36 31.8 36 34V44" fill="#FF6A13" />
          <path d="M44 44V34C44 31.8 45.8 30 48 30C50.2 30 52 31.8 52 34V44" fill="#FFF1E8" stroke="#FF6A13" strokeWidth="1.3" />
        </svg>
      );
    case "fees":
      return (
        <svg width="80" height="54" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <rect x="10" y="12" width="60" height="32" rx="5" fill="#111111" />
          <rect x="10" y="19" width="60" height="6" fill="#FF6A13" />
          <rect x="17" y="31" width="16" height="6" rx="2" fill="#FFF1E8" />
          <circle cx="57" cy="34" r="5" fill="#FF6A13" fillOpacity="0.85" />
          <circle cx="62" cy="34" r="5" fill="#FFD8C2" fillOpacity="0.9" />
        </svg>
      );
    case "portal":
      return (
        <svg width="80" height="54" viewBox="0 0 80 54" fill="none" aria-hidden="true">
          <rect x="14" y="9" width="34" height="24" rx="5" fill="#FFF1E8" stroke="#FF6A13" strokeWidth="1.5" />
          <circle cx="23" cy="21" r="4" fill="#FF6A13" />
          <rect x="30" y="18" width="13" height="2.5" rx="1.2" fill="#111111" />
          <rect x="30" y="23" width="9" height="2.5" rx="1.2" fill="#9A8F85" />
          <rect x="34" y="25" width="32" height="20" rx="5" fill="#111111" />
          <rect x="40" y="31" width="20" height="2.5" rx="1.2" fill="#FFFFFF" />
          <rect x="40" y="36" width="14" height="2.5" rx="1.2" fill="#FF6A13" />
        </svg>
      );
  }
}

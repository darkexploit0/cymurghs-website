"use client";

import { useLanguage } from "./LanguageContext";

type ScrollIndicatorProps = {
  targetId?: string;
};

export default function ScrollIndicator({ targetId = "team-section" }: ScrollIndicatorProps) {
  const { t } = useLanguage();

  const handleScroll = () => {
    const nextSection = document.getElementById(targetId);
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <button
      type="button"
      className="scroll-indicator"
      onClick={handleScroll}
      aria-label={t.scroll.scrollDown}
    >
      <svg width="120" height="120" viewBox="0 0 120 120">
        <defs>
          <path id="circle-path" d="M 60,60 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0" />
        </defs>
        <text fill="#FFFFFF" fontFamily="Bricolage Grotesque, Figtree, sans-serif" fontSize="10" fontWeight="400" letterSpacing="0.2em">
          <textPath href="#circle-path" startOffset="0%">
            {`${t.scroll.scrollDown} • ${t.scroll.scrollDown} • ${t.scroll.scrollDown} •`}
          </textPath>
        </text>
        {/* Center Arrow */}
        <g transform="translate(60, 60) scale(0.6)">
          <path d="M 14 5.3417969 C 13.744125 5.3417969 13.487969 5.4412187 13.292969 5.6367188 L 13.207031 5.7226562 C 12.816031 6.1136563 12.816031 6.7467188 13.207031 7.1367188 L 17.070312 11 L 4 11 C 3.448 11 3 11.448 3 12 C 3 12.552 3.448 13 4 13 L 17.070312 13 L 13.207031 16.863281 C 12.816031 17.254281 12.816031 17.887344 13.207031 18.277344 L 13.292969 18.363281 C 13.683969 18.754281 14.317031 18.754281 14.707031 18.363281 L 20.363281 12.707031 C 20.754281 12.316031 20.754281 11.682969 20.363281 11.292969 L 14.707031 5.6367188 C 14.511531 5.4412187 14.255875 5.3417969 14 5.3417969 z" fill="#FFFFFF" transform="translate(-12, -12)" />
        </g>
      </svg>
    </button>
  );
}


import React from 'react';

interface EmblemLogoProps {
  variant?: 'master' | 'dark' | 'light' | 'monochrome' | 'icon';
  className?: string;
}

export const EmblemLogo: React.FC<EmblemLogoProps> = ({
  variant = 'dark',
  className = 'w-16 h-16',
}) => {
  const isLight = variant === 'light';
  const isMono = variant === 'monochrome';
  const isMaster = variant === 'master';

  const uid = variant;

  const solidKidneyFill = isLight
    ? '#1266B3'
    : isMono
      ? '#263547'
      : `url(#kidneyChrome-${uid})`;

  const ureterStroke = isLight
    ? '#1266B3'
    : isMono
      ? '#263547'
      : `url(#ureterCyan-${uid})`;

  const coreFill = isLight
    ? '#1266B3'
    : isMono
      ? '#263547'
      : `url(#coreChrome-${uid})`;

  const arcStroke = isLight
    ? '#1266B3'
    : isMono
      ? '#263547'
      : `url(#arcCyan-${uid})`;

  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 240 240"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Emblème Officiel Dr Younes Jeddine"
    >
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={`kidneyChrome-${uid}`}
          x1="40"
          x2="195"
          y1="38"
          y2="165"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#D7E3F0" />
          <stop offset="72%" stopColor="#8CA3B8" />
          <stop offset="100%" stopColor="#425970" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={`coreChrome-${uid}`}
          x1="102"
          x2="138"
          y1="130"
          y2="190"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#C9D8E6" />
          <stop offset="100%" stopColor="#5D748B" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={`ureterCyan-${uid}`}
          x1="120"
          x2="120"
          y1="72"
          y2="196"
        >
          <stop offset="0%" stopColor="#6CE1FF" />
          <stop offset="55%" stopColor="#20C7E8" />
          <stop offset="100%" stopColor="#1266B3" />
        </linearGradient>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={`arcCyan-${uid}`}
          x1="34"
          x2="176"
          y1="52"
          y2="206"
        >
          <stop offset="0%" stopColor="#6CE1FF" />
          <stop offset="65%" stopColor="#20C7E8" />
          <stop offset="100%" stopColor="#1266B3" />
        </linearGradient>
        {isMaster && (
          <filter
            filterUnits="userSpaceOnUse"
            height="220"
            id="emblemGlow"
            width="220"
            x="10"
            y="10"
          >
            <feGaussianBlur result="blur" stdDeviation="4" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        )}
      </defs>

      {/* Outer sweeping cyan orbit arc matching logo02 */}
      <path
        d="M84 42C44 60 28 106 42 150C56 192 104 216 154 202C168 198 180 191 189 182"
        stroke={arcStroke}
        strokeLinecap="round"
        strokeWidth={isMaster ? '4.5' : '4'}
        opacity={isLight || isMono ? '0.9' : '0.95'}
      />

      {/* Left Renal Wing (Sculpted Kidney Silhouette) */}
      <path
        d="M88 52C64 46 44 66 44 96C44 126 62 146 82 142C94 139 98 128 92 117C87 108 86 98 92 88C97 79 101 66 96 58C94 54 91 53 88 52Z"
        fill={solidKidneyFill}
      />

      {/* Right Renal Wing (Sculpted Kidney Silhouette) */}
      <path
        d="M152 52C176 46 196 66 196 96C196 126 178 146 158 142C146 139 142 128 148 117C153 108 154 98 148 88C143 79 139 66 144 58C146 54 149 53 152 52Z"
        fill={solidKidneyFill}
      />

      {/* Bilateral Ureter Conduits converging around central core */}
      <path
        d="M93 92C106 94 114 106 112 124C110 140 100 154 105 170C109 182 118 190 120 198"
        stroke={ureterStroke}
        strokeLinecap="round"
        strokeWidth="6.5"
        filter={isMaster ? 'url(#emblemGlow)' : undefined}
      />
      <path
        d="M147 92C134 94 126 106 128 124C130 140 140 154 135 170C131 182 122 190 120 198"
        stroke={ureterStroke}
        strokeLinecap="round"
        strokeWidth="6.5"
        filter={isMaster ? 'url(#emblemGlow)' : undefined}
      />
      {/* Upper Renal Pelvis V-bridge */}
      <path
        d="M96 92L120 120L144 92"
        stroke={ureterStroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4.5"
      />

      {/* Central Vesical / Prostatic Core Droplet */}
      <path
        d="M120 138C110 138 103 147 103 158C103 169 111 178 116 184L116 192C116 194.5 117.8 196 120 196C122.2 196 124 194.5 124 192L124 184C129 178 137 169 137 158C137 147 130 138 120 138Z"
        fill={coreFill}
      />
    </svg>
  );
};

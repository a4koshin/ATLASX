export function HeroMorphPhoneIllustration({
  className,
}: {
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 420 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <clipPath id="phoneBody">
          <rect x="70" y="24" width="280" height="512" rx="44" />
        </clipPath>
        <clipPath id="leftHalf">
          <rect x="70" y="24" width="140" height="512" />
        </clipPath>
        <clipPath id="rightHalf">
          <rect x="210" y="24" width="140" height="512" />
        </clipPath>
        <clipPath id="screenArea">
          <rect x="84" y="52" width="252" height="456" rx="28" />
        </clipPath>
        <linearGradient id="morphSeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2D318B" stopOpacity="0" />
          <stop offset="35%" stopColor="#2D318B" stopOpacity="0.35" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#017BFF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#017BFF" stopOpacity="0" />
        </linearGradient>
        <filter id="phoneShadow" x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow
            dx="0"
            dy="24"
            stdDeviation="28"
            floodColor="#2D318B"
            floodOpacity="0.18"
          />
        </filter>
        <filter id="chalkRough">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="1.4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      {/* Soft ground */}
      <ellipse
        cx="210"
        cy="548"
        rx="150"
        ry="14"
        fill="#2D318B"
        fillOpacity="0.06"
      />

      <g filter="url(#phoneShadow)" className="morph-phone-float">
        {/* Device chrome */}
        <rect
          x="70"
          y="24"
          width="280"
          height="512"
          rx="44"
          fill="#1a1d52"
        />
        <rect
          x="70"
          y="24"
          width="280"
          height="512"
          rx="44"
          stroke="#2D318B"
          strokeWidth="2"
        />

        {/* ========== LEFT: chalk wireframe on indigo ========== */}
        <g clipPath="url(#phoneBody)">
          <g clipPath="url(#leftHalf)">
            <rect x="70" y="24" width="210" height="512" fill="#2D318B" />

            <g
              clipPath="url(#screenArea)"
              stroke="#FFFFFF"
              strokeOpacity="0.82"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              filter="url(#chalkRough)"
            >
              {/* Status / header sketch */}
              <path d="M108 78 C140 74, 170 76, 196 78" strokeOpacity="0.55" />
              <circle cx="118" cy="104" r="12" strokeDasharray="3 4" />
              <path d="M140 98 C158 94, 178 96, 198 100" />
              <path d="M140 112 C160 110, 176 112, 194 116" strokeOpacity="0.5" />

              {/* Nav pills sketch */}
              <path d="M108 140 C120 136, 136 138, 148 142 C150 150, 146 158, 134 160 C120 162, 108 156, 106 146 Z" />
              <path d="M160 142 C174 138, 190 140, 200 146" strokeOpacity="0.55" />

              {/* Card wireframes */}
              <path d="M108 178 C130 174, 170 176, 198 180 L196 248 C170 254, 130 252, 110 248 Z" />
              <path d="M118 196 C140 192, 168 194, 188 198" strokeOpacity="0.55" />
              <path d="M118 214 C148 210, 170 214, 186 218" strokeOpacity="0.4" />
              <path d="M118 230 C136 228, 154 230, 170 234" strokeOpacity="0.35" />

              <path d="M108 270 C132 266, 172 268, 198 274 L196 330 C168 336, 128 334, 110 328 Z" />
              <path d="M120 292 C146 288, 168 292, 186 296" strokeOpacity="0.5" />
              <path d="M120 308 C140 306, 158 308, 176 312" strokeOpacity="0.35" />

              {/* Chart scribble */}
              <path d="M112 360 C128 350, 140 368, 156 348 C168 336, 178 356, 194 342" />
              <path d="M110 380 L196 380" strokeOpacity="0.35" strokeDasharray="4 5" />

              {/* List rows */}
              <path d="M110 404 L192 408" strokeOpacity="0.45" />
              <path d="M110 424 L180 428" strokeOpacity="0.35" />
              <path d="M110 444 L188 446" strokeOpacity="0.3" />

              {/* Bottom tab bar sketch */}
              <path d="M108 478 C140 474, 170 476, 198 480" strokeOpacity="0.5" />
              <circle cx="128" cy="492" r="5" strokeOpacity="0.55" />
              <circle cx="158" cy="490" r="5" strokeOpacity="0.55" />
              <circle cx="188" cy="492" r="5" strokeOpacity="0.55" />
            </g>

            {/* Chalk annotation */}
            <text
              x="140"
              y="60"
              textAnchor="middle"
              fill="#FFFFFF"
              fillOpacity="0.45"
              fontSize="10"
              fontFamily="var(--font-sketch-family), cursive"
              letterSpacing="0.08em"
            >
              wireframe
            </text>
          </g>

          {/* ========== RIGHT: polished flat UI ========== */}
          <g clipPath="url(#rightHalf)">
            <rect x="140" y="24" width="210" height="512" fill="#F7F9FF" />

            <g clipPath="url(#screenArea)">
              {/* Status bar */}
              <rect x="210" y="52" width="126" height="28" fill="#FFFFFF" />
              <rect x="222" y="62" width="36" height="5" rx="2.5" fill="#2D318B" fillOpacity="0.2" />
              <circle cx="318" cy="66" r="4" fill="#017BFF" />

              {/* Profile header */}
              <circle cx="236" cy="108" r="14" fill="#017BFF" />
              <rect x="258" y="100" width="58" height="7" rx="3.5" fill="#2D318B" />
              <rect x="258" y="112" width="40" height="5" rx="2.5" fill="#2D318B" fillOpacity="0.25" />

              {/* Pills */}
              <rect x="222" y="138" width="48" height="22" rx="11" fill="#017BFF" />
              <rect x="278" y="138" width="42" height="22" rx="11" fill="#FFFFFF" stroke="#017BFF" strokeWidth="1.2" />

              {/* Cards */}
              <rect x="222" y="176" width="102" height="72" rx="14" fill="#FFFFFF" />
              <rect
                x="222"
                y="176"
                width="102"
                height="72"
                rx="14"
                stroke="#017BFF"
                strokeOpacity="0.15"
              />
              <rect x="234" y="190" width="40" height="6" rx="3" fill="#2D318B" fillOpacity="0.3" />
              <rect x="234" y="204" width="64" height="16" rx="5" fill="#017BFF" />
              <rect x="234" y="228" width="48" height="5" rx="2.5" fill="#2D318B" fillOpacity="0.15" />

              <rect x="222" y="260" width="102" height="58" rx="14" fill="#2D318B" />
              <rect x="234" y="274" width="36" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.55" />
              <rect x="234" y="288" width="54" height="12" rx="4" fill="#017BFF" />

              {/* Chart */}
              <rect x="222" y="334" width="102" height="72" rx="14" fill="#FFFFFF" />
              <path
                d="M234 388 C246 376, 254 392, 266 368 C276 352, 286 374, 306 360"
                stroke="#017BFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M234 388 C246 376, 254 392, 266 368 C276 352, 286 374, 306 360 L306 396 L234 396 Z"
                fill="#017BFF"
                fillOpacity="0.1"
              />

              {/* List */}
              <rect x="222" y="418" width="102" height="12" rx="6" fill="#017BFF" fillOpacity="0.12" />
              <rect x="222" y="438" width="86" height="12" rx="6" fill="#2D318B" fillOpacity="0.08" />
              <rect x="222" y="458" width="96" height="12" rx="6" fill="#2D318B" fillOpacity="0.06" />

              {/* Tab bar */}
              <rect x="210" y="486" width="126" height="22" fill="#FFFFFF" />
              <circle cx="236" cy="497" r="5" fill="#017BFF" />
              <circle cx="268" cy="497" r="5" fill="#2D318B" fillOpacity="0.2" />
              <circle cx="300" cy="497" r="5" fill="#2D318B" fillOpacity="0.2" />
            </g>

            <text
              x="280"
              y="60"
              textAnchor="middle"
              fill="#017BFF"
              fillOpacity="0.55"
              fontSize="10"
              fontFamily="var(--font-geometric-family), ui-sans-serif, system-ui"
              fontWeight="400"
              letterSpacing="0.12em"
            >
              LIVE
            </text>
          </g>

          {/* Morph seam */}
          <g className="morph-seam">
            <rect
              x="198"
              y="52"
              width="24"
              height="456"
              fill="url(#morphSeam)"
            />
            <path
              d="M210 70 C214 120, 206 180, 210 240 C214 300, 206 360, 210 420 C212 450, 210 480, 210 500"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeOpacity="0.85"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="210" cy="240" r="5" fill="#FFFFFF" />
            <circle cx="210" cy="240" r="2.5" fill="#017BFF" />
          </g>

          {/* Notch */}
          <rect x="168" y="32" width="84" height="18" rx="9" fill="#12143a" />
        </g>
      </g>

      {/* Side labels */}
      <text
        x="36"
        y="290"
        fill="#2D318B"
        fillOpacity="0.35"
        fontSize="11"
        fontFamily="var(--font-geometric-family), ui-sans-serif, system-ui"
        fontWeight="400"
        letterSpacing="0.18em"
        transform="rotate(-90 36 290)"
      >
        SKETCH
      </text>
      <text
        x="400"
        y="290"
        fill="#017BFF"
        fillOpacity="0.45"
        fontSize="11"
        fontFamily="var(--font-geometric-family), ui-sans-serif, system-ui"
        fontWeight="400"
        letterSpacing="0.18em"
        transform="rotate(90 400 290)"
      >
        PRODUCT
      </text>
    </svg>
  )
}

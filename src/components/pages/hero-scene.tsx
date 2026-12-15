export function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <svg viewBox="0 0 1600 760" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a1a1f" />
            <stop offset=".35" stopColor="#3a1a24" />
            <stop offset=".58" stopColor="#a32038" />
            <stop offset=".7" stopColor="#d9435c" />
            <stop offset="1" stopColor="#d9435c" />
          </linearGradient>
          <radialGradient id="sun" cx="0.8" cy="0.56" r="0.3">
            <stop offset="0" stopColor="#ff7a8f" stopOpacity=".55" />
            <stop offset="1" stopColor="#ff7a8f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a1520" />
            <stop offset="1" stopColor="#140c0f" />
          </linearGradient>
          <linearGradient id="trail" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity=".45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1600" height="760" fill="url(#sky)" />
        <rect width="1600" height="760" fill="url(#sun)" />
        <g className="clouds">
          <ellipse
            cx="200"
            cy="140"
            rx="180"
            ry="26"
            fill="#fff"
            fillOpacity=".035"
          />
          <ellipse
            cx="320"
            cy="128"
            rx="120"
            ry="20"
            fill="#fff"
            fillOpacity=".035"
          />
          <ellipse
            cx="900"
            cy="90"
            rx="220"
            ry="24"
            fill="#fff"
            fillOpacity=".035"
          />
          <ellipse
            cx="1050"
            cy="80"
            rx="140"
            ry="18"
            fill="#fff"
            fillOpacity=".035"
          />
          <ellipse
            cx="1400"
            cy="170"
            rx="200"
            ry="24"
            fill="#fff"
            fillOpacity=".035"
          />
        </g>
        <g className="fly fly1">
          <g transform="translate(0 26)">
            <rect x="-360" y="22" width="360" height="4" fill="url(#trail)" />
            <g transform="scale(0.8) rotate(-3 110 26)" className="jet">
              <path d="M118 19 L98 3 L106 3 L138 19 Z" fill="#BFC6D0" />
              <path d="M10 22 L-8 31 L6 31 L36 25 Z" fill="#C9CFD8" />
              <path
                className="jet-body"
                d="M30 16 H172 C196 16 213 20 221 27 C213 33 196 36 172 36 H42 C30 36 20 32 12 27 L2 13 C10 13 21 16 30 16 Z"
                fill="#FFFFFF"
              />
              <path
                d="M40 30 H190 C200 31 210 32 216 31 C206 35 192 36 172 36 H42 C34 36 26 34 20 31 Z"
                fill="#E3E7ED"
              />
              <path d="M5 14 L-6 -22 L13 -22 L40 16 Z" fill="#E92147" />
              <path
                d="M0 -14 L13 -14 L16 -8 L2 -8 Z"
                fill="#FFFFFF"
                fillOpacity=".85"
              />
              <rect
                x="34"
                y="27.5"
                width="168"
                height="2.4"
                rx="1.2"
                fill="#E92147"
              />
              <circle cx="62" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="71" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="80" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="89" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="98" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="107" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="116" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="125" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="134" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="143" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="152" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="161" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="170" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="179" cy="22.5" r="1.4" fill="#9AA5B3" />
              <path d="M203 21 L211 21 L216 25.5 L204 25.5 Z" fill="#4A5363" />
              <path d="M122 28 L82 60 L97 60 L150 30 Z" fill="#D5DAE2" />
              <rect
                x="98"
                y="39"
                width="32"
                height="12"
                rx="6"
                fill="#C3CAD4"
              />
              <ellipse cx="129.5" cy="45" rx="2.6" ry="5.4" fill="#6E7B8C" />
              <rect
                x="98"
                y="43.5"
                width="10"
                height="3"
                rx="1.5"
                fill="#E92147"
              />
            </g>
          </g>
        </g>
        <g className="fly fly2">
          <g transform="translate(0 0)">
            <rect x="-240" y="14" width="240" height="3" fill="url(#trail)" />
            <g transform="scale(0.62) rotate(-3 110 26)" className="jet">
              <path d="M118 19 L98 3 L106 3 L138 19 Z" fill="#BFC6D0" />
              <path d="M10 22 L-8 31 L6 31 L36 25 Z" fill="#C9CFD8" />
              <path
                className="jet-body"
                d="M30 16 H172 C196 16 213 20 221 27 C213 33 196 36 172 36 H42 C30 36 20 32 12 27 L2 13 C10 13 21 16 30 16 Z"
                fill="#FFFFFF"
              />
              <path
                d="M40 30 H190 C200 31 210 32 216 31 C206 35 192 36 172 36 H42 C34 36 26 34 20 31 Z"
                fill="#E3E7ED"
              />
              <path d="M5 14 L-6 -22 L13 -22 L40 16 Z" fill="#E92147" />
              <path
                d="M0 -14 L13 -14 L16 -8 L2 -8 Z"
                fill="#FFFFFF"
                fillOpacity=".85"
              />
              <rect
                x="34"
                y="27.5"
                width="168"
                height="2.4"
                rx="1.2"
                fill="#E92147"
              />
              <circle cx="62" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="71" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="80" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="89" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="98" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="107" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="116" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="125" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="134" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="143" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="152" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="161" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="170" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="179" cy="22.5" r="1.4" fill="#9AA5B3" />
              <path d="M203 21 L211 21 L216 25.5 L204 25.5 Z" fill="#4A5363" />
              <path d="M122 28 L82 60 L97 60 L150 30 Z" fill="#D5DAE2" />
              <rect
                x="98"
                y="39"
                width="32"
                height="12"
                rx="6"
                fill="#C3CAD4"
              />
              <ellipse cx="129.5" cy="45" rx="2.6" ry="5.4" fill="#6E7B8C" />
              <rect
                x="98"
                y="43.5"
                width="10"
                height="3"
                rx="1.5"
                fill="#E92147"
              />
            </g>
          </g>
        </g>
        <g className="fly fly3">
          <g transform="translate(0 10)">
            <rect x="-180" y="10" width="180" height="2" fill="url(#trail)" />
            <g transform="scale(0.38) rotate(-3 110 26)" className="jet">
              <path d="M118 19 L98 3 L106 3 L138 19 Z" fill="#BFC6D0" />
              <path d="M10 22 L-8 31 L6 31 L36 25 Z" fill="#C9CFD8" />
              <path
                className="jet-body"
                d="M30 16 H172 C196 16 213 20 221 27 C213 33 196 36 172 36 H42 C30 36 20 32 12 27 L2 13 C10 13 21 16 30 16 Z"
                fill="#FFFFFF"
              />
              <path
                d="M40 30 H190 C200 31 210 32 216 31 C206 35 192 36 172 36 H42 C34 36 26 34 20 31 Z"
                fill="#E3E7ED"
              />
              <path d="M5 14 L-6 -22 L13 -22 L40 16 Z" fill="#E92147" />
              <path
                d="M0 -14 L13 -14 L16 -8 L2 -8 Z"
                fill="#FFFFFF"
                fillOpacity=".85"
              />
              <rect
                x="34"
                y="27.5"
                width="168"
                height="2.4"
                rx="1.2"
                fill="#E92147"
              />
              <circle cx="62" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="71" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="80" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="89" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="98" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="107" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="116" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="125" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="134" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="143" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="152" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="161" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="170" cy="22.5" r="1.4" fill="#9AA5B3" />
              <circle cx="179" cy="22.5" r="1.4" fill="#9AA5B3" />
              <path d="M203 21 L211 21 L216 25.5 L204 25.5 Z" fill="#4A5363" />
              <path d="M122 28 L82 60 L97 60 L150 30 Z" fill="#D5DAE2" />
              <rect
                x="98"
                y="39"
                width="32"
                height="12"
                rx="6"
                fill="#C3CAD4"
              />
              <ellipse cx="129.5" cy="45" rx="2.6" ry="5.4" fill="#6E7B8C" />
              <rect
                x="98"
                y="43.5"
                width="10"
                height="3"
                rx="1.5"
                fill="#E92147"
              />
            </g>
          </g>
        </g>
        <g transform="translate(0 -150)">
          <path
            transform="translate(840 0)"
            d="M0 560 V520 H60 V490 H90 V520 H140 V470 H170 V520 H230 V500 H300 V520 H380 V480 H400 V520 H470 V505 H560 V520 H620 V488 H650 V520 H760 V560 Z"
            fill="#1b1b1b"
          />
          <g className="port">
            <g transform="translate(980 0)">
              <path d="M0 560 L12 300 L24 560 Z" fill="#262626" />
              <rect x="-6" y="292" width="260" height="14" fill="#2b2b2b" />
              <rect x="-60" y="292" width="60" height="14" fill="#2b2b2b" />
              <path d="M12 300 L180 300" stroke="#E92147" strokeWidth="3" />
              <g className="hoist">
                <path d="M170 306 V400" stroke="#777" strokeWidth="2" />
                <rect x="146" y="400" width="52" height="34" fill="#E92147" />
              </g>
            </g>
            <g transform="translate(1250 0)">
              <path d="M0 560 L12 300 L24 560 Z" fill="#262626" />
              <rect x="-6" y="292" width="260" height="14" fill="#2b2b2b" />
              <rect x="-60" y="292" width="60" height="14" fill="#2b2b2b" />
              <path d="M12 300 L180 300" stroke="#E92147" strokeWidth="3" />
              <g className="hoist">
                <path d="M170 306 V400" stroke="#777" strokeWidth="2" />
                <rect x="146" y="400" width="52" height="34" fill="#E92147" />
              </g>
            </g>
          </g>
          <rect x="0" y="560" width="1600" height="200" fill="url(#sea)" />
          <g className="waves">
            <path
              d="M0 590 Q40 584 80 590 T160 590 T240 590 T320 590 T400 590 T480 590 T560 590 T640 590 T720 590 T800 590 T880 590 T960 590 T1040 590 T1120 590 T1200 590 T1280 590 T1360 590 T1440 590 T1520 590 T1600 590 T1680 590 T1760 590"
              fill="none"
              stroke="#E92147"
              strokeOpacity=".25"
              strokeWidth="2"
            />
          </g>
          <g className="sail">
            <g transform="translate(0 600)">
              <g>
                <path d="M0 0 H520 L486 52 H28 Z" fill="#141414" />
                <rect x="0" y="-6" width="520" height="8" fill="#E92147" />
                <rect x="60" y="-38" width="42" height="30" fill="#E92147" />
                <rect x="104" y="-38" width="42" height="30" fill="#F4F4F4" />
                <rect x="148" y="-38" width="42" height="30" fill="#8A8A8A" />
                <rect x="192" y="-38" width="42" height="30" fill="#B8152F" />
                <rect x="236" y="-38" width="42" height="30" fill="#D9D9D9" />
                <rect x="280" y="-38" width="42" height="30" fill="#E92147" />
                <rect x="324" y="-38" width="42" height="30" fill="#5A5A5A" />
                <rect x="368" y="-38" width="42" height="30" fill="#F4F4F4" />
                <rect x="412" y="-38" width="42" height="30" fill="#E92147" />
                <rect x="82" y="-70" width="42" height="30" fill="#B8152F" />
                <rect x="126" y="-70" width="42" height="30" fill="#D9D9D9" />
                <rect x="170" y="-70" width="42" height="30" fill="#E92147" />
                <rect x="214" y="-70" width="42" height="30" fill="#5A5A5A" />
                <rect x="258" y="-70" width="42" height="30" fill="#F4F4F4" />
                <rect x="302" y="-70" width="42" height="30" fill="#E92147" />
                <rect x="346" y="-70" width="42" height="30" fill="#F4F4F4" />
                <rect x="452" y="-86" width="40" height="80" fill="#2a2a2a" />
                <rect
                  x="458"
                  y="-78"
                  width="28"
                  height="8"
                  fill="#9ec3ff"
                  fillOpacity=".5"
                />
                <rect x="466" y="-108" width="10" height="24" fill="#2a2a2a" />
              </g>
            </g>
          </g>
          <rect x="0" y="668" width="1600" height="300" fill="#0d0d0d" />
          <path
            d="M0 712 H1600"
            stroke="#F4F4F4"
            strokeOpacity=".35"
            strokeWidth="3"
            strokeDasharray="40 30"
            className="lanes"
          />
          <g className="drive drive1">
            <g transform="translate(0 652)">
              <g>
                <rect x="0" y="0" width="150" height="46" fill="#E92147" />
                <path
                  d="M8 4v38M22 4v38M36 4v38M50 4v38M64 4v38M78 4v38M92 4v38M106 4v38M120 4v38M134 4v38"
                  stroke="#000"
                  strokeOpacity=".18"
                  strokeWidth="2"
                />
                <path d="M154 10h30l18 20v20h-48z" fill="#F4F4F4" />
                <rect
                  x="164"
                  y="16"
                  width="18"
                  height="12"
                  fill="#9ec3ff"
                  fillOpacity=".55"
                />
                <rect x="-4" y="46" width="210" height="8" fill="#111" />
                <circle
                  cx="26"
                  cy="58"
                  r="10"
                  fill="#111"
                  stroke="#555"
                  strokeWidth="3"
                />
                <circle
                  cx="58"
                  cy="58"
                  r="10"
                  fill="#111"
                  stroke="#555"
                  strokeWidth="3"
                />
                <circle
                  cx="180"
                  cy="58"
                  r="10"
                  fill="#111"
                  stroke="#555"
                  strokeWidth="3"
                />
              </g>
            </g>
          </g>
          <g className="drive drive2">
            <g transform="translate(0 652) scale(.9)">
              <g>
                <rect x="0" y="0" width="150" height="46" fill="#D9D9D9" />
                <path
                  d="M8 4v38M22 4v38M36 4v38M50 4v38M64 4v38M78 4v38M92 4v38M106 4v38M120 4v38M134 4v38"
                  stroke="#000"
                  strokeOpacity=".18"
                  strokeWidth="2"
                />
                <path d="M154 10h30l18 20v20h-48z" fill="#E92147" />
                <rect
                  x="164"
                  y="16"
                  width="18"
                  height="12"
                  fill="#9ec3ff"
                  fillOpacity=".55"
                />
                <rect x="-4" y="46" width="210" height="8" fill="#111" />
                <circle
                  cx="26"
                  cy="58"
                  r="10"
                  fill="#111"
                  stroke="#555"
                  strokeWidth="3"
                />
                <circle
                  cx="58"
                  cy="58"
                  r="10"
                  fill="#111"
                  stroke="#555"
                  strokeWidth="3"
                />
                <circle
                  cx="180"
                  cy="58"
                  r="10"
                  fill="#111"
                  stroke="#555"
                  strokeWidth="3"
                />
              </g>
            </g>
          </g>
          <rect x="0" y="760" width="1600" height="200" fill="#0d0d0d" />
        </g>
      </svg>
    </div>
  );
}

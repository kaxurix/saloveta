import { profile as p } from "@/data/invitationData";

export function Postmark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 56 48"
      width="43"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinejoin="round"
    >
      <g transform="rotate(-12 28 24)">
        <rect x="6" y="11" width="44" height="30" rx="4" fill="#fff6ed" />
        <path d="M7 39 27 24 49 39M7 13l21 16 21-16" />
        <path
          d="M28 33C6 20 22 10 28 19 36 10 50 21 28 33Z"
          fill="currentColor"
          stroke="#fff6ed"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

export function LovePost() {
  return (
    <svg
      viewBox="0 0 600 490"
      aria-hidden
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="lining" x2=".2" y2="1">
          <stop stopColor="#ff96a3" />
          <stop offset=".6" stopColor="#da455f" />
        </linearGradient>
        <linearGradient id="pink" x2=".1" y2="1">
          <stop stopColor="#ffc1c9" />
          <stop offset="1" stopColor="#ff899f" />
        </linearGradient>
        <linearGradient id="front" x2=".2" y2="1">
          <stop stopColor="#ffd2d5" />
          <stop offset="1" stopColor="#ff9baa" />
        </linearGradient>
        <radialGradient id="seal" cx=".3" cy=".18" r=".9">
          <stop stopColor="#ff6657" />
          <stop offset=".44" stopColor="#dc2539" />
          <stop offset=".9" stopColor="#b11332" />
          <stop offset="1" stopColor="#960b26" />
        </radialGradient>
        <pattern
          id="lines"
          width="220"
          height="21"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 20H220" stroke="#e7c4b1" strokeWidth="1" />
        </pattern>
        <pattern id="tape" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="#ffe7a4" />
          <path
            d="M0 2H9M2 0V9"
            stroke="#e2a43f"
            strokeWidth="3"
            opacity=".4"
          />
        </pattern>
        <path id="glint" d="M0-21Q2-3 16 0Q2 2 0 21Q-2 2-16 0Q-2-3 0-21Z" />
        <path id="heart" d="M0 17C-43-9-14-28 0-10 14-28 43-9 0 17" />
      </defs>
      <path
        d="M6 266c62 44 92-28 64-31s-12 69 64 44M447 358c79 38 138-40 104-46-24-5-5 68 50 43"
        stroke="#bd635f"
        strokeDasharray="5 8"
        strokeWidth="2"
      />
      <g
        transform="rotate(6 300 267)"
        style={{ filter: "drop-shadow(1px 17px 14px #8e2b2835)" }}
      >
        <path
          d="M110 206 283 59q17-15 34 0l173 147v223H110Z"
          fill="url(#lining)"
          stroke="#e56e80"
          strokeWidth="2"
        />
        <g
          transform="rotate(9 390 181)"
          style={{ filter: "drop-shadow(1px 4px 5px #63141145)" }}
        >
          <rect x="260" y="77" width="214" height="238" rx="4" fill="#fff9e9" />
          <rect x="271" y="127" width="193" height="161" fill="url(#lines)" />
          <text
            x="297"
            y="136"
            fontFamily="Caveat,cursive"
            fontWeight="600"
            fontSize="37"
            fill="#592b27"
          >
            {p.salutation}
          </text>
          <path
            d="M347 184c-54-22-25-53-2-26 18-33 47-9 2 26l10-27-22 15 4-12-6 4m13 11 22-15-12 15"
            stroke="#dc3244"
            strokeWidth="3"
          />
        </g>
        <g
          transform="rotate(-19 205 174)"
          style={{ filter: "drop-shadow(2px 5px 5px #69242b52)" }}
        >
          <rect x="109" y="53" width="199" height="239" rx="3" fill="#fffdf5" />
          <image
            href={p.photos[0].src}
            x="120"
            y="64"
            width="177"
            height="181"
            preserveAspectRatio="xMidYMid slice"
          />
          <path
            d="M162 41h96l-4 5 4 4-4 6 4 5-3 6h-96l3-6-3-5 4-6-4-4Z"
            fill="url(#tape)"
            opacity=".89"
            transform="rotate(5 210 54)"
          />
        </g>
        <path
          d="M110 206l192 126 188-126v218q0 7-7 7H117q-7 0-7-7Z"
          fill="url(#pink)"
          stroke="#ec8193"
          strokeWidth="1.5"
        />
        <path d="M110 209l188 125 191-126" stroke="#ffe3e5" strokeWidth="2" />
        <path
          d="M111 427 274 303q26-19 52 0l163 124q-1 5-9 5H120q-8 0-9-5"
          fill="url(#front)"
          stroke="#e68292"
          style={{ filter: "drop-shadow(0 -3px 4px #8a293629)" }}
        />
        <path
          d="M125 424 280 309q20-16 40 0l155 115"
          stroke="#ffebe7"
          strokeDasharray="6 6"
          strokeWidth="2"
        />
        <g
          transform="translate(301 314)"
          style={{ filter: "drop-shadow(1px 5px 3px #83243577)" }}
        >
          <path
            d="M0-44Q15-48 24-38T40-23Q47-11 43 1T41 19Q38 31 25 36T1 44Q-12 47-23 39T-39 25Q-46 14-43 2T-42-16Q-38-30-23-37T0-44"
            fill="url(#seal)"
          />
          <circle r="35" stroke="#ff7a68" strokeWidth="2" fill="#a51430" />
          <circle r="32" fill="url(#seal)" stroke="#7d0d27" />
          <use
            href="#heart"
            fill="#8d0b25"
            stroke="#ff7767"
            strokeWidth="1.5"
            transform="scale(.94)"
          />
        </g>
      </g>
      <g
        transform="translate(479 206) rotate(12)"
        style={{ filter: "drop-shadow(0 3px 3px #84252a44)" }}
      >
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse
            key={i}
            cy="-26"
            rx="11"
            ry="24"
            transform={`rotate(${i * 40})`}
            fill="#fffdf1"
            stroke="#f4dfc8"
          />
        ))}
        <circle r="17" fill="#ffb52c" />
        <circle r="13" fill="#ffce54" />
      </g>
      <g fill="#f4ae2b">
        <use href="#glint" transform="translate(84 149)" />
        <use href="#glint" transform="translate(510 97) scale(.85)" />
        <use href="#glint" transform="translate(530 119) scale(.4)" />
        <use href="#glint" transform="translate(74 362) scale(.73)" />
      </g>
      <g fill="#db3149">
        <use
          href="#heart"
          transform="translate(371 46) rotate(17) scale(.75)"
        />
        <use
          href="#heart"
          transform="translate(99 65) rotate(-21) scale(.48)"
        />
      </g>
      <g
        transform="translate(475 366) rotate(-11)"
        stroke="#aa293d"
        strokeWidth="2.6"
      >
        <path d="M-25 21Q-66 39-106-5m1 16-4-20 22 3" />
        <text
          fontFamily="Caveat,cursive"
          fontSize="29"
          fontWeight="600"
          fill="#aa293d"
          stroke="none"
          y="25"
        >
          {p.hint}
        </text>
      </g>
    </svg>
  );
}

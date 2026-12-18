import { play as t, type Special } from "@/data/invitationData";

const ink = "#492838",
  pink = "#fd657b",
  gold = "#ffbe44",
  cream = "#fff8e8",
  jade = "#4da58e";
function Heart({ x = 150, y = 125, k = 1, color = pink }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${k})`}
      fill={color}
      d="M0 26C-59-8-20-41 0-19 19-41 60-8 0 26Z"
    />
  );
}
function Smile({ x = 150, y = 135 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-1, 1].map((i) => (
        <g key={i}>
          <ellipse cx={i * 21} rx="4" ry="6" fill={ink} />
          <ellipse
            cx={i * 30}
            cy="9"
            rx="7"
            ry="4"
            fill="#ff9088"
            stroke="none"
          />
        </g>
      ))}
      <path d="M-8 5q8 12 16 0" />
    </g>
  );
}
function Flower({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeWidth="2.3">
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          rx="10"
          ry="16"
          cy="-13"
          transform={`rotate(${45 * i})`}
          fill={color}
        />
      ))}
      <circle r="12" fill={gold} />
      <path d="M-4 2q4 5 8 0" />
    </g>
  );
}
function Bow() {
  return (
    <g fill={pink}>
      <path d="M150 86C65-9 48 109 150 86C235-9 252 109 150 86Z" />
      <path d="M106 69l44 17 43-17" />
      <rect x="137" y="69" width="26" height="28" rx="8" />
    </g>
  );
}
function Icon({ slug, marks }: { slug: Special["slug"]; marks?: number[] }) {
  switch (slug) {
    case "botol":
      return (
        <g transform="rotate(17 150 127)">
          <path fill="#d78a54" d="M127 19h46l-4 48h-38Z" />
          <path d="M138 27v7m12 4v-6m10-9v7" />
          <path
            fill="#c7f7ef"
            d="M124 46h52v37q0 7 18 17t15 36v73q0 18-18 18h-82q-18 0-18-18v-73q-3-26 15-36t18-17Z"
          />
          <rect x="116" y="43" width="68" height="17" rx="6" fill="#75cece" />
          <path
            fill="#6fc9db"
            d="M92 166q29-15 58 1t58-1v43q0 17-18 17h-80q-18 0-18-17Z"
          />
          <g transform="rotate(-36 150 157)">
            <rect x="127" y="103" width="46" height="102" rx="9" fill={cream} />
            <ellipse cx="150" cy="107" rx="22" ry="7" fill="#f1b384" />
            <path d="M160 107h-20M127 150h46v11h-46Z" fill={pink} />
            <Heart y={154} k={0.48} />
          </g>
          <path
            d="M102 137q-1-22 15-26M102 147v13"
            stroke="white"
            strokeWidth="6"
          />
          <path d="M123 71q28 8 54 0l36 35" stroke="#8e5032" />
          <Heart x={210} y={109} k={0.56} />
        </g>
      );
    case "buket":
      return (
        <>
          <path
            fill={jade}
            d="M150 169Q36 141 42 64q49 5 95 52Q98 25 153 9q30 14 17 95 28-56 84-60-1 88-104 125"
          />
          <path fill="#f5b568" d="M47 109 154 47l101 62-73 119H116Z" />
          {[
            [85, 86],
            [211, 85],
            [148, 55],
            [120, 102],
            [174, 103],
          ].map(([x, y], i) => (
            <Flower
              key={i}
              x={x}
              y={y}
              color={
                marks ? (t.colors[marks[i % 3]] ?? "#faead8") : t.colors[i]
              }
            />
          ))}
          <path fill={cream} d="M47 108q89 11 136 121h-68Z" />
          <path fill="#ffdfb3" d="M253 108q-88 11-138 121h68Z" />
          <g transform="translate(30 118) scale(.8)">
            <Bow />
          </g>
        </>
      );
    case "bulan":
      return (
        <>
          <path d="M183 27A101 101 0 1 0 250 174Q85 207 183 27Z" fill={gold} />
          <path d="M70 109q11-47 55-63" stroke="#ffec9b" strokeWidth="9" />
          <Smile x={106} y={143} />
          <path
            d="M213 49l12 25 28 5-20 19 5 28-26-13-24 13 4-28-20-19 29-5Z"
            fill={cream}
          />
          <path
            d="M87 220q-38-19-5-43 24-11 37 5 23-47 65-10 5 7 8 21 41-13 40 16-1 13-22 13Z"
            fill="#ddd3ff"
          />
        </>
      );
    case "kafe":
      return (
        <g transform="rotate(-6 150 135)">
          <path strokeWidth="13" stroke={ink} d="M102 76 79 16" />
          <path strokeWidth="7" stroke={pink} d="M102 76 79 16" />
          <path fill={cream} d="M79 79q68-119 142 0l-18 134q-49 16-106 0Z" />
          <path
            fill={["#99c271", "#b598d5", "#ba7a54"][marks?.[0] ?? 0]}
            d="M83 103q24 19 44 2t40 0 50-2l-14 110q-49 16-106 0Z"
          />
          <rect x="67" y="71" width="166" height="22" rx="11" fill={cream} />
          <Smile y={151} />
          {[115, 137, 159, 181].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={199 - (i % 2) * 10}
              r="8"
              fill="#80514a"
            />
          ))}
          <Flower x={210} y={70} color="#fff4d4" />
        </g>
      );
    case "piringan":
      return (
        <g transform="rotate(-9 150 125)">
          <rect x="38" y="36" width="224" height="182" rx="20" fill="#cb5551" />
          <rect x="38" y="28" width="224" height="178" rx="20" fill="#ff8781" />
          <circle cx="135" cy="116" r="76" fill="#312639" />
          {[43, 48, 57, 62, 69].map((r) => (
            <circle
              key={r}
              cx="135"
              cy="116"
              r={r}
              stroke="#62526b"
              strokeWidth="2"
            />
          ))}
          <circle cx="135" cy="116" r="35" fill={gold} />
          <Heart x={135} y={116} k={0.65} />
          <circle cx="232" cy="60" r="16" fill={cream} />
          <path stroke={ink} strokeWidth="12" d="M232 60v78l-34 30" />
          <path stroke={cream} strokeWidth="6" d="M232 60v78l-34 30" />
          <path strokeWidth="14" d="M203 164l-12 11" />
        </g>
      );
    case "detak":
      return (
        <>
          <path
            fill={cream}
            d="M114 112Q-16 31 37 116q0 21 22 27-4 22 40 28M187 112Q313 31 263 116q0 21-22 27 4 22-40 28"
          />
          <g transform="translate(150 121) scale(2.8)" strokeWidth="1.4">
            <Heart x={0} y={0} color="#f43b5a" />
          </g>
          <path d="M87 99q9-30 33-20" stroke="#ffbbb6" strokeWidth="9" />
          <Smile y={123} />
          <path fill={gold} d="m133 40-9-26 24 14 14-18 8 23 20-8-19 25Z" />
        </>
      );
    case "kamera":
      return (
        <g transform="rotate(-8 150 125)">
          <rect x="87" y="15" width="132" height="133" fill={cream} />
          <path fill="#8ad0e0" d="M98 26h110v86H98Z" />
          <path fill={jade} d="m98 77 40-34 31 25 17-11 22 20H98Z" />
          <rect x="44" y="77" width="212" height="140" rx="23" fill={cream} />
          <path d="M44 132h212v61q0 24-24 24H68q-24 0-24-24Z" fill="#e87754" />
          <circle cx="150" cy="149" r="52" fill="#403449" />
          <circle cx="150" cy="149" r="37" fill="#656383" />
          <Heart y={150} k={0.85} />
          <circle cx="130" cy="126" r="8" fill="white" stroke="none" />
          <rect x="196" y="95" width="42" height="20" rx="6" fill={gold} />
          <circle cx="76" cy="103" r="12" fill={pink} />
        </g>
      );
    case "kue":
      return (
        <>
          <ellipse cx="150" cy="197" rx="112" ry="29" fill="#ff92a2" />
          <rect x="65" y="81" width="170" height="124" rx="22" fill="#e98867" />
          <path fill="#ffb4bf" d="M65 140h170v25H65Z" />
          <path
            fill={cream}
            d="M65 113q-20-54 85-54t85 54q-11 30-33 0-22-15-23 23-11 37-36-9-8-31-31-7-27 25-47-7Z"
          />
          {(marks ?? [0, 1, 4, 3, 4]).map((c, i) => (
            <g
              key={i}
              transform={`translate(${[92, 207, 142, 180, 121][i]} ${[74, 79, 57, 62, 84][i]})`}
            >
              <circle r="18" fill={t.colors[c]} />
              <path d="M0-16q-8-20 8-21" />
              <circle r="5" cx="-5" cy="-6" fill="white" stroke="none" />
            </g>
          ))}
          <Smile y={169} />
        </>
      );
    case "labu":
      return (
        <>
          <path d="M139 94q9-54-14-63l29-9 16 62" fill={jade} />
          {[103, 197, 150].map((x) => (
            <ellipse
              key={x}
              cx={x}
              cy="140"
              rx="56"
              ry="78"
              fill={x === 150 ? "#ffac32" : "#f28124"}
            />
          ))}
          <path
            d="m80 134 26-30 20 30Zm94 0 20-30 26 30ZM93 154l31 10 6-8 18 7 19-8 6 9 32-10q-56 76-112 0"
            fill={ink}
          />
          <g transform="translate(97 -2) scale(.55)">
            <Bow />
          </g>
        </>
      );
    case "ayah":
      return (
        <g transform="rotate(-11 150 125)">
          <rect x="31" y="46" width="238" height="157" rx="7" fill={cream} />
          <path
            d="M43 54H256M43 194H256"
            stroke="#ce5947"
            strokeWidth="7"
            strokeDasharray="14 14"
          />
          <path d="M153 74v103M166 138h80m-80 17h80m-80 17h53" />
          <path
            d="M55 112h64q3 56-32 56t-32-56M119 118q37-4 14 23l-17 3M77 100q-14-11 2-22m16 22q-14-11 2-22"
            fill="#70b9c8"
          />
          <Heart x={87} y={137} k={0.45} />
          <rect
            x="196"
            y="70"
            width="49"
            height="52"
            fill="#ffca90"
            strokeDasharray="3 5"
          />
          <Heart x={220} y={98} k={0.5} />
        </g>
      );
    case "wisuda":
      return (
        <>
          <path fill="#433862" d="M75 87h149v60q-73 48-149 0Z" />
          <path fill="#625696" d="M20 82 150 22l130 60-130 60Z" />
          <path d="M150 82l99 10v70" stroke={gold} strokeWidth="6" />
          <ellipse cx="150" cy="82" rx="13" ry="7" fill={gold} />
          <path d="m239 186 10-38 10 38Z" fill={gold} />
          <g transform="rotate(-10 150 190)">
            <rect x="64" y="163" width="161" height="48" rx="9" fill={cream} />
            <ellipse cx="66" cy="187" rx="10" ry="24" fill="#eec18e" />
            <path d="M134 163h27v48h-27Z" fill={pink} />
            <Heart y={193} k={0.72} />
          </g>
        </>
      );
    case "roket":
      return (
        <g transform="rotate(33 150 125)">
          <path fill={gold} d="M115 162q-16 45 35 81 45-39 35-81Z" />
          <path
            fill={pink}
            d="M122 113Q60 127 68 216l65-45h34l65 45q8-89-54-103Z"
          />
          <path fill={cream} d="M111 179Q71 81 150 6q79 75 39 173Z" />
          <path fill={pink} d="M113 60q12-36 37-54 25 18 37 54Z" />
          <circle cx="150" cy="111" r="32" fill="#76cad9" />
          <Heart y={111} k={0.64} />
          <rect x="106" y="173" width="88" height="15" rx="7" fill="#bbb1dd" />
        </g>
      );
    case "kado":
      return (
        <g transform="rotate(7 150 125)">
          <rect x="65" y="103" width="170" height="110" rx="12" fill={gold} />
          <rect x="55" y="88" width="190" height="44" rx="9" fill="#ffdd76" />
          <path fill={pink} d="M132 88h36v125h-36Z" />
          <Bow />
          <Smile y={163} />
        </g>
      );
  }
}

export default function Souvenir({
  slug,
  marks,
}: {
  slug: Special["slug"];
  marks?: number[];
}) {
  return (
    <svg
      viewBox="0 0 300 250"
      aria-hidden="true"
      fill="none"
      stroke={ink}
      strokeWidth="3.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {[
        [36, 58],
        [259, 35],
        [273, 174],
        [54, 217],
      ].map(([x, y], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${i % 2 ? 0.72 : 1})`}
          d="M0-17Q2-2 13 0 2 2 0 17-2 2-13 0-2-2 0-17"
          fill={i % 2 ? cream : gold}
          strokeWidth="2"
        />
      ))}
      <g style={{ filter: "drop-shadow(0 6px 0 #50263127)" }}>
        <Icon slug={slug} marks={marks} />
      </g>
    </svg>
  );
}

import { Oyen } from "./Oyen";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Headphones, PawPrint } from "lucide-react";
import { data as d } from "@/data/invitationData";

export function Envelope() {
  return (
    <div className="art" aria-hidden>
      <svg viewBox="0 0 360 260" fill="none">
        <defs>
          <linearGradient id="fold" x2=".4" y2="1">
            <stop stopColor="#ffb593" />
            <stop offset="1" stopColor="#e07b56" />
          </linearGradient>
          <linearGradient id="front" x2=".1" y2="1">
            <stop stopColor="#ffc4a4" />
            <stop offset="1" stopColor="#ef9269" />
          </linearGradient>
          <radialGradient id="wax" cx=".4" cy=".3" r=".7">
            <stop stopColor="#e75b39" />
            <stop offset=".8" stopColor="#b9321f" />
            <stop offset="1" stopColor="#912317" />
          </radialGradient>
        </defs>
        <g stroke="#d66b43" strokeLinecap="round" strokeWidth="2">
          <path d="M43 81l-15-8m24-1-8-17m16 9 1-9m230 148 14 6m-12-15 19-2" />
          <path d="M293 49c-4-23 17-27 13-7 14-22 26-2-13 7Z" />
          <path
            strokeDasharray="4 6"
            strokeWidth="1.4"
            d="M297 59q49 24 22 54t-4-10q14 0 0 24t36 21M7 180q48-23 35-4t-14-5q0-18 36-18"
          />
        </g>
        <path
          fill="#dda338"
          d="M81 14q1 14 11 15-10 1-11 16-2-15-12-16 10-1 12-15M320 152q2 13 11 14-10 2-11 15-2-13-11-15 10-1 11-14M50 202q2 12 10 13-9 2-10 13-2-11-10-13 9-1 10-13"
        />
        <g
          transform="rotate(-6 180 140)"
          style={{ filter: "drop-shadow(0px 12px 9px #773b222e)" }}
        >
          <path fill="#cc6547" d="M66 98 170 19q10-8 20 0l104 79v129H66Z" />
          <path fill="#ac4a34" d="M66 98 180 31l114 67-114 84Z" />
          <g transform="rotate(10 180 120)">
            <rect
              x="87"
              y="48"
              width="190"
              height="141"
              rx="4"
              fill="#fffaf0"
              stroke="#efd7bb"
            />
            <rect
              x="94"
              y="55"
              width="176"
              height="126"
              rx="2"
              stroke="#e8bd99"
              strokeDasharray="4 3"
            />
            <path
              fill="#d95335"
              d="M181 102c-39-20-14-42 0-25 15-19 37 5 0 25"
            />
            <path
              d="M128 116h107m-94 10h80"
              stroke="#d8b99d"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
          <path
            fill="url(#fold)"
            d="M66 98l114 76 114-76v128q0 6-6 6H72q-6 0-6-6Z"
          />
          <path fill="#a8442938" d="m67 228 113-90 113 90Z" />
          <path
            fill="url(#front)"
            d="m67 229 103-80q10-7 20 0l103 80q-1 4-7 4H73q-6 0-6-4"
          />
          <path stroke="#ffd7b8" d="m69 228 101-79q10-7 20 0l101 79" />
          <g
            transform="translate(180 157)"
            style={{ filter: "drop-shadow(1px 4px 2px #752c2066)" }}
          >
            <path
              fill="url(#wax)"
              d="M-25-5Q-23-26-6-25Q9-30 21-17Q29-4 24 11Q18 27 1 26Q-16 28-24 13Q-29 6-25-5"
            />
            <circle r="20" stroke="#ff9270" strokeWidth="1.3" />
            <path fill="#ffa17a" d="M0 11C-24-3-8-17 0-7 9-17 24-3 0 11" />
          </g>
        </g>
      </svg>
    </div>
  );
}
export default function Gate({ next }: { next: () => void }) {
  const [i, set] = useState(0),
    g = d.gate;
  const [pets, pet] = useState(0);
  const [prompt, action] = g.prompts[i];
  return (
    <>
      <small>{g.label}</small>
      <h1 className="postTitle">
        {g.greeting}<em>{d.recipient}!</em>
        <br/>{g.line}
      </h1>
      <button className="courier" aria-label={g.pet} onClick={() => pet(pets + 1)}>
        <motion.span key={pets + "-" + i} initial={{scale:.9, rotate:-4}} animate={{scale:1, rotate:0}}>
          <Oyen parcel mood={pets ? 1 : [0,2,1][i]} />
          <span className="meow">{g.meows[pets % g.meows.length]}</span>
        </motion.span>
      </button>
      <div className="postmark"><PawPrint size={15}/>{g.from}</div>
      <motion.p className="max-w-[290px] min-h-12" key={i}
        initial={{opacity:0,y:6}} animate={{opacity:1,y:0}}>{prompt}</motion.p>
      <button className="cta" onClick={() => i === g.prompts.length - 1 ? next() : set(i + 1)}>
        {action}<ArrowRight size={19} />
      </button>
      <div className="flex items-center gap-2 text-xs text-[#756056]">
        <Headphones size={15} />{g.hint}
      </div>
    </>
  );
}

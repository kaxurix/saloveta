import { useState } from "react";
import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import confetti from "canvas-confetti";
import { data } from "@/data/invitationData";

export default function Wish({next}: {next: () => void}) {
  const [lit, setLit] = useState([true, true, true]);
  const done = !lit.some(Boolean);
  const copy = data.wish;

  function blow(index:number) {
    const remaining = lit.map((on,i) => i !== index && on);
    setLit(remaining);
    if (!remaining.some(Boolean)) {
      void confetti({particleCount:140, spread:105, origin:{y:.6}, disableForReducedMotion:true,
        colors:["#e95d41","#ffbd43","#a8b38c","#e88d95"]});
    }
  }

  return <>
    <h1>{done ? copy.done : copy.title}</h1>
    <div className="cake">
      <div className="candles">
        {lit.map((on,i) => (
          <button key={i} disabled={!on} onClick={() => blow(i)}
            aria-label={copy.candle + " " + (i+1)}>
            {on ? <span className="flame"/> :
              <motion.span className="smoke" initial={{opacity:1}} animate={{y:-32,opacity:0}}/>}
            <span className="wax"/>
          </button>
        ))}
      </div>
      <svg viewBox="0 0 300 180" aria-hidden stroke="#64362b" strokeWidth="3">
        <ellipse cx="150" cy="149" rx="145" ry="25" fill="#b3c7b7"/>
        <path d="M31 40h238v98c0 37-238 37-238 0Z" fill="#f2a168"/>
        <path d="M31 91c0 36 238 36 238 0v22c0 36-238 36-238 0Z" fill="#fff0ce"/>
        <path d="M31 29c0-32 238-32 238 0v44q-18 19-33-3-24 52-45 8-40 43-80 0-28 46-47-8-16 23-33 0Z" fill="#ffb8be"/>
        <ellipse cx="150" cy="30" rx="119" ry="25" fill="#fff1d6"/>
        {[60,105,150,195,240].map((x,i)=>
          <circle key={x} cx={x} cy={41 - (i-2)**2*2} r="9" fill="#eb593a"/>)}
        <g fill="#562f24" strokeLinecap="round">
          <circle cx="120" cy="61" r="3"/><circle cx="180" cy="61" r="3"/>
          <path d="M141 63q9 14 18 0" fill="none"/>
        </g>
      </svg>
    </div>
    <p>{done ? copy.result : copy.hint}</p>
    {done && <motion.button initial={{scale:.8}} animate={{scale:1}} className="cta" onClick={next}>
      {copy.read}<MailOpen size={20}/>
    </motion.button>}
  </>;
}

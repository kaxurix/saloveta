import { motion } from "framer-motion";

export function Oyen({ mood = 0, parcel = false }: { mood?: number; parcel?: boolean }) {
  const smile = mood % 3 === 1;
  const sad = mood % 3 === 2;
  return (
    <svg viewBox={parcel ? "0 0 340 302" : "45 0 250 195"} aria-hidden="true"
      fill="none" stroke="#532e22" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5">
      <defs>
        <linearGradient id="fur" x2="0" y2="1">
          <stop stopColor="#ffc66b"/><stop offset="1" stopColor="#f49648"/>
        </linearGradient>
        <linearGradient id="post" x2="0" y2="1">
          <stop stopColor="#ff9472"/><stop offset="1" stopColor="#e9684d"/>
        </linearGradient>
      </defs>
      <g stroke="none" fill="#e7a128">
        <path d="M43 86q2 17 14 19-12 2-14 21-2-19-16-21 14-2 16-19M274 41q1 14 11 15-10 2-11 16-2-14-12-16 10-1 12-15"/>
        <circle cx="93" cy="37" r="4"/><circle cx="300" cy="129" r="4"/>
      </g>
      <g stroke="#c74a32" strokeWidth="3">
        <path d="M53 68 40 57m23 2-5-16m220 59 17-8m-13 18 15 2"/>
        <path fill="#f68775" d="M218 49c-27-12-13-31-3-17 8-23 31-9 3 17Z"/>
      </g>
      <motion.g key={mood} initial={{y:8, rotate:-8}} animate={{y:0,rotate:sad?6:smile?-5:0}}>
        <path fill="url(#fur)" d="M83 109Q76 42 95 51l41 23q32-8 66 0l43-22q19-5 12 57c34 61-15 82-87 82S52 170 83 109Z"/>
        <path fill="#f89184" stroke="none" d="M94 99q-5-41 7-32l20 13ZM220 80l21-13q9-7 5 32Z"/>
        <path fill="#fff1d7" stroke="none" d="M88 159q5-22 47-24 26-2 35-20 9 18 35 20 42 2 47 24-20 29-82 29t-82-29"/>
        <path fill="#db702e" stroke="none" d="M144 74q11 36 15-2l-15 2m19-3q9 55 16 0Zm20 1q4 37 15 2ZM77 126q32 9-2 11Zm186 0q-32 9 2 11Z"/>
        <g fill="#f47c65" stroke="none"><ellipse cx="111" cy="145" rx="13" ry="7"/><ellipse cx="229" cy="145" rx="13" ry="7"/></g>
        {[131,209].map(x => smile ?
          <path key={x} d={`M${x-10} 127q10-17 20 0`} strokeWidth="5"/> :
          <g key={x} className="blink">
            <ellipse cx={x} cy="124" rx="10" ry="13" fill="#45261e" stroke="none"/>
            <circle cx={x-3} cy="119" r="3.5" fill="white" stroke="none"/>
            {sad && <path d={`M${x} 137q-12 20 0 20t0-20`} fill="#a7d6df" strokeWidth="2"/>}
          </g>)}
        <path d="M165 131q5-3 10 0l-5 5Z" fill="#512921"/>
        {sad ? <path d="M161 148q9-10 18 0"/> : <>
          <path d="M160 144q10 31 20 0" fill="#f58883"/>
          <path d="M150 140q10 10 20-4 10 14 20 4" fill="#fff1d7"/>
        </>}
        <path d="M94 139l-32-5m32 14-30 7m182-16 32-5m-32 14 30 7" strokeWidth="2.8"/>
        <g transform="rotate(-12 153 64)">
          <path d="M119 77 147 11l38 57Q151 62 119 77Z" fill="#df5f48"/>
          <path d="m133 47 27-16 8 12-42 21Z" fill="#ffe4a0" stroke="none"/>
          <path d="M119 77 147 11l38 57Q151 62 119 77Z"/>
          <circle cx="147" cy="13" r="10" fill="#ffc753"/>
        </g>
      </motion.g>
      {parcel && <>
        <path d="M55 200Q-3 185 21 220t4-11q-10 27 28 51m238-38q56-12 28-36t-2 25" stroke="#c66c53" strokeDasharray="4 7" strokeWidth="2"/>
        <g transform="rotate(-4 170 220)">
          <rect x="61" y="168" width="218" height="115" rx="10" fill="url(#post)"/>
          <path d="m65 278 84-62h42l84 62" stroke="#bd4935"/>
          <path d="m63 175 96 62q11 7 22 0l96-62q-2-7-9-7H72q-7 0-9 7Z" fill="#ffab88"/>
          <path d="M170 253c-53-31-18-60 0-39 18-21 53 8 0 39Z" fill="#d93e37" stroke="#fff5e5" strokeWidth="6"/>
          {[103,235].map(x=><g key={x} transform={`translate(${x} 167)`}>
            <path d="M-20 4C-20-22 19-22 20 4Q20 22 0 21T-20 4Z" fill="#fff2d9"/>
            <path d="M-7 19v-8m14 8v-8" strokeWidth="2.4"/>
          </g>)}
        </g>
        <path d="M302 237q1 16 12 18-11 2-12 18-1-16-13-18 12-2 13-18Z" fill="#f6b938" stroke="none"/>
      </>}
    </svg>
  );
}

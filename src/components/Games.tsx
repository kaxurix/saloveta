import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import { data as d } from "@/data/invitationData";
type Props = { next: () => void };

export function Dodge({ next }: Props) {
  const [tries, set] = useState(0),
    [x, move] = useState(50);
  const { yes, no, hint, title } = d.dodge;
  return (
    <>
      <motion.div
        key={tries}
        initial={{ scale: 0.6, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
      >
        <Heart size={96} fill="var(--coral)" stroke="var(--coral)" />
      </motion.div>
      <h1>{title}</h1>
      <p>{hint}</p>
      <motion.button
        className="cta max-w-44"
        animate={{ scale: 1 + Math.min(tries, 6) * 0.06 }}
        onClick={next}
      >
        {yes}
        <Heart size={18} />
      </motion.button>
      <div className="relative h-40 w-full mt-3">
        <motion.button
          className="disc absolute w-32"
          style={{ translateX: "-50%" }}
          animate={{ left: x + "%", top: tries % 2 ? 96 : 0 }}
          onClick={() => {
            move(x >= 50 ? 26 + Math.random() * 14 : 60 + Math.random() * 14);
            set(tries + 1);
          }}
        >
          {no[tries % no.length]}
        </motion.button>
      </div>
    </>
  );
}
export function Quiz({ next }: Props) {
  const [i, set] = useState(0),
    [choice, pick] = useState<number>();
  const item = d.quiz[i];
  return (
    <>
      <p>
        {d.quizLabel} {i + 1} / {d.quiz.length}
      </p>
      <h1 className="question">{item.q}</h1>
      <div key={i} className="grid gap-3 w-full">
        {item.options.map((option, j) => (
          <button
            className="option"
            key={option}
            disabled={choice !== undefined}
            aria-pressed={choice === j}
            onClick={() => pick(j)}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="min-h-36 w-full">
        {choice !== undefined && (
          <motion.div
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <p>{choice === item.answer ? item.hit : item.miss}</p>
            <button
              className="cta mt-5"
              onClick={() => {
                if (i === d.quiz.length - 1) return next();
                pick(undefined);
                set(i + 1);
              }}
            >
              {d.next}
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </div>
    </>
  );
}

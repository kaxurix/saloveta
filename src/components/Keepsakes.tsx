import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Gift,
  RotateCcw,
  Copy,
} from "lucide-react";
import confetti from "canvas-confetti";
import { data as d } from "@/data/invitationData";
type Props = { next: () => void };

export function Album({ next }: Props) {
  const [i, set] = useState(0),
    [flip, turn] = useState(false),
    [broken, fail] = useState(false);
  const item = d.memories[i],
    count = d.memories.length;
  function change(by: number) {
    set((i + by + count) % count);
    turn(false);
    fail(false);
  }
  return (
    <>
      <h1>{d.album}</h1>
      <div className="stack" key={i}>
        <motion.button
          className="photo"
          initial={{ rotate: -8 }}
          animate={{ rotate: -3, rotateY: flip ? 180 : 0 }}
          onClick={() => turn(!flip)}
          aria-label={flip ? item.note : item.title}
        >
          <span className="face">
            {broken ? (
              <Heart className="m-auto" size={72} />
            ) : (
              <Image
                src={item.src}
                alt={item.title}
                width={800}
                height={800}
                onError={() => fail(true)}
              />
            )}
            {item.title}
          </span>
          <span className="face reverse">
            {item.note}
            <Heart size={24} />
          </span>
        </motion.button>
      </div>
      <p>{flip ? d.back : d.flip}</p>
      <div className="flex items-center gap-7">
        <button
          className="disc"
          aria-label={d.prevPhoto}
          onClick={() => change(-1)}
        >
          <ChevronLeft />
        </button>
        {i + 1} / {count}
        <button
          className="disc"
          aria-label={d.nextPhoto}
          onClick={() => change(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <button className="cta" onClick={next}>
        {d.read}
        <ArrowRight size={18} />
      </button>
    </>
  );
}
export function Letter({ next }: Props) {
  return (
    <>
      <article className="paper text-left p-6">
        <h1 className="question">{d.letter.heading}</h1>
        {d.letter.body.map((line, i) => (
          <motion.p
            key={line}
            className="mt-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.32, duration: 0.55 }}
          >
            {line}
          </motion.p>
        ))}
        <p className="mt-6">{d.letter.sign}</p>
        <em className="signature">
          {d.sender}
          <Heart size={16} />
        </em>
      </article>
      <button className="cta" onClick={next}>
        {d.letter.cta}
        <Gift size={18} />
      </button>
    </>
  );
}
export function Vouchers({ next }: Props) {
  const [status, report] = useState("");
  const [codes, set] = useState<Record<string, string>>(() => {
    const saved: Record<string, string> = {};
    try {
      for (const v of d.vouchers) {
        const value = localStorage.getItem(d.id + v.id);
        if (value) saved[v.id] = value;
      }
    } catch {}
    return saved;
  });
  const claimed = d.vouchers.filter(v => codes[v.id]);
  const invoice = [
    d.invoice.intro,
    ...claimed.map(v => v.title + " · " + codes[v.id]),
    d.invoice.outro,
  ].join("\n");
  async function copyInvoice() {
    try {
      await navigator.clipboard.writeText(invoice);
      report(d.invoice.copied);
    } catch {
      report(d.invoice.manual);
    }
  }
  function claim(id: string) {
    report("");
    const code =
      id +
      "-" +
      crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase();
    set((old) => ({ ...old, [id]: code }));
    try {
      localStorage.setItem(d.id + id, code);
    } catch {}
    void confetti({
      particleCount: 95,
      spread: 78,
      origin: { y: 0.7 },
      disableForReducedMotion: true,
      colors: ["#d96b43", "#aac1a0", "#f7b792", "#ebbd52"],
    });
  }
  return (
    <>
      <h1>{d.gifts}</h1>
      <p>{d.instructions}</p>
      {d.vouchers.map((v) => (
        <motion.div layout key={v.id} className="paper ticket">
          <div>
            <h2>{v.title}</h2>
            <p>{v.note}</p>
          </div>
          {codes[v.id] ? (
            <motion.strong
              initial={{ scale: 1.5 }}
              animate={{ scale: 1, rotate: -5 }}
            >
              {d.claimed}
              <br />
              {codes[v.id]}
            </motion.strong>
          ) : (
            <button className="disc" onClick={() => claim(v.id)}>
              {d.claim}
            </button>
          )}
        </motion.div>
      ))}
      {claimed.length > 0 && (
        <motion.button className="cta" onClick={copyInvoice}
          initial={{scale:0.85}} animate={{scale:1}}>
          <Copy size={17}/>{d.invoice.copy}
        </motion.button>
      )}
      {status && <p role="status">{status}</p>}
      {status === d.invoice.manual && (
        <textarea aria-label={d.invoice.copy} className="paper w-full p-4" rows={6}
          readOnly value={invoice} onFocus={event => event.target.select()}/>
      )}
      <button className="signature py-3" onClick={next}>
        <RotateCcw size={16} />
        {d.restart}
      </button>
    </>
  );
}

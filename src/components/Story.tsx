"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Music2, VolumeX } from "lucide-react";
import { data as d, profile } from "@/data/invitationData";
import Wish from "./Wish";
import "./birthday.css";
import Gate from "@/components/Gate";
import { Dodge, Quiz } from "@/components/Games";
import { Album, Letter, Vouchers } from "@/components/Keepsakes";

export default function Story({ audioAvailable }: { audioAvailable: boolean }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const touched = useRef(false);
  function play() {
    const a = audio.current;
    if (!a || !audioAvailable) {
      setFailed(true);
      return;
    }
    a.volume = 0.42;
    a.play().catch(() => setFailed(true));
  }
  function next() {
    if (!step && !touched.current) play();
    setStep((step + 1) % d.steps.length);
    window.scrollTo(0, 0);
  }
  const Scene = [Gate, Dodge, Quiz, Album, Wish, Letter, Vouchers][step];
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 290, damping: 26 }}
    >
      <main className="birthday relative mx-auto min-h-screen max-w-[430px] overflow-clip">
        <header className="sticky top-0 z-20 flex items-center gap-4 px-6 py-4">
          <Link
            href="/#koleksi"
            aria-label={profile.collection}
            className="flex h-11 items-center"
          >
            <ArrowLeft size={19} />
          </Link>
          <div className="flex flex-1 gap-1.5" aria-label={d.steps[step]}>
            {d.steps.map((label, i) => (
              <span
                key={label}
                className="h-1 flex-1 rounded-full transition-colors"
                style={{ background: i <= step ? "var(--coral)" : "#e7dcd0" }}
              />
            ))}
          </div>
          <audio
            ref={audio}
            src={audioAvailable ? d.audio : undefined}
            preload="none"
            loop
            onPlaying={() => {
              setPlaying(true);
              setFailed(false);
            }}
            onPause={() => setPlaying(false)}
            onError={() => {
              setFailed(true);
              setPlaying(false);
            }}
          />
          <button
            className="disc"
            aria-label={playing ? d.pause : d.play}
            onClick={() => {
              touched.current = true;
              if (playing) audio.current?.pause();
              else play();
            }}
          >
            {playing ? <Music2 size={19} /> : <VolumeX size={19} />}
          </button>
          {failed && (
            <small
              role="status"
              className="absolute top-full right-5 bg-white p-2 rounded-xl"
            >
              {d.unavailable}
            </small>
          )}
        </header>
        <AnimatePresence mode="wait">
          <motion.section
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, transition: { duration: 0.16 } }}
            aria-live="polite"
          >
            {step > 0 && <small>{d.steps[step]}</small>}
            <Scene next={next} />
          </motion.section>
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

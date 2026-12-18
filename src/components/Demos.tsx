"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Heart,
  MailOpen,
  Music2,
  RotateCcw,
  VolumeX,
} from "lucide-react";
import {
  data as d,
  profile as p,
  wedding as w,
  album as a,
} from "@/data/invitationData";
import s from "./Demos.module.css";

export function Book({
  cover,
  silentStart,
  theme,
  start,
  children,
}: {
  cover?: ReactNode;
  silentStart?: boolean;
  theme: string;
  start: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const touched = useRef(false);
  const audio = useRef<HTMLAudioElement>(null);
  function play() {
    if (!audio.current) return;
    audio.current.volume = 0.38;
    audio.current.play().catch(() => setFailed(true));
  }
  return (
    <MotionConfig reducedMotion="user">
      <main className={s.book + " " + theme}>
        <header>
          <Link href="/#koleksi">
            <ArrowLeft size={18} />
            {p.collection}
          </Link>
          <audio
            ref={audio}
            loop
            preload="none"
            src={d.audio}
            onPlaying={() => {
              setPlaying(true);
              setFailed(false);
            }}
            onPause={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
          {failed && <span role="status">{d.unavailable}</span>}
          <button
            className="disc"
            aria-label={playing ? d.pause : d.play}
            onClick={() => {
              touched.current = true;
              if (playing) audio.current?.pause();
              else play();
            }}
          >
            {playing ? <Music2 size={18} /> : <VolumeX size={18} />}
          </button>
        </header>
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={String(open)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.27 }}
          >
            {open ? (
              children
            ) : (
              <>
                {cover ??
                  (theme === s.wedding ? (
                    <>
                      <Image
                        src={p.photos[1].src}
                        alt={p.photos[1].alt}
                        fill
                        loading="eager"
                      />
                      <small>{w.intro}</small>
                      <h1>{w.title}</h1>
                      <p>{w.date}</p>
                    </>
                  ) : (
                    <>
                      <small>{a.caption}</small>
                      <h1>{a.title}</h1>
                      <div className={s.snapshot}>
                        <Image
                          src={p.photos[0].src}
                          alt={p.photos[0].alt}
                          width={640}
                          height={680}
                          loading="eager"
                        />
                        <Heart fill="currentColor" size={26} />
                      </div>
                      <p>{a.intro}</p>
                    </>
                  ))}
                <button
                  className={s.next}
                  onClick={() => {
                    if (!touched.current && !silentStart) play();
                    setOpen(true);
                    window.scrollTo(0, 0);
                  }}
                >
                  <MailOpen size={18} />
                  {start}
                </button>
              </>
            )}
          </motion.section>
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

function Photo({ index }: { index: number }) {
  const [flipped, flip] = useState(false);
  const item = d.memories[index];
  return (
    <>
      <small>
        {a.caption} · {index + 1} / {d.memories.length}
      </small>
      <h1>{item.title}</h1>
      <motion.button
        className={s.snapshot}
        onClick={() => flip(!flipped)}
        aria-pressed={flipped}
        initial={{ rotate: 6 }}
        animate={{ rotate: flipped ? 3 : -4, rotateY: flipped ? 180 : 0 }}
      >
        <Image src={item.src} alt={item.title} width={600} height={600} />
        <Heart fill="currentColor" />
        <span>{item.note}</span>
      </motion.button>
      <p>{flipped ? d.back : a.flip}</p>
    </>
  );
}

export function AlbumStory() {
  const [index, set] = useState(0);
  const end = d.memories.length;
  return (
    <Book theme={s.album} start={a.open}>
      {index < end ? (
        <>
          <Photo key={index} index={index} />
          <div className={s.controls}>
            {index > 0 && (
              <button
                aria-label={a.back}
                className="disc"
                onClick={() => set(index - 1)}
              >
                <ChevronLeft />
              </button>
            )}
            <button className={s.next} onClick={() => set(index + 1)}>
              {index === end - 1 ? a.read : d.nextPhoto}
              <ArrowRight size={18} />
            </button>
          </div>
        </>
      ) : (
        <>
          <motion.article
            className={s.letter}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <Heart fill="currentColor" />
            <h1>{a.letter}</h1>
            <p>{a.body}</p>
            <em>{a.sign}</em>
          </motion.article>
          <button className={s.next} onClick={() => set(0)}>
            <RotateCcw size={16} />
            {a.replay}
          </button>
        </>
      )}
    </Book>
  );
}

export function Invitation() {
  const [guest, setGuest] = useState("");
  const [answer, setAnswer] = useState(0);
  const [sent, confirm] = useState(false);
  return (
    <Book theme={s.wedding} start={w.open}>
      <small>{w.intro}</small>
      <h1>{w.title}</h1>
      <p>{w.welcome}</p>
      <div className={s.schedule}>
        <h2>{w.date}</h2>
        <p>{w.venue}</p>
        <div>
          {w.events.map(([event, time]) => (
            <div key={event}>
              <b>{event}</b>
              <p>{time}</p>
            </div>
          ))}
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (guest.trim()) confirm(true);
        }}
      >
        <h2>{w.rsvp}</h2>
        {sent ? (
          <>
            <p role="status">
              {w.thanks}
              {guest.trim()}! ♥<br />
              {w.answers[answer]}
            </p>
            <button
              type="button"
              className={s.next}
              onClick={() => confirm(false)}
            >
              {w.edit}
            </button>
          </>
        ) : (
          <>
            <input
              aria-label={w.guest}
              placeholder={w.guest}
              value={guest}
              onChange={(e) => setGuest(e.target.value)}
              required
              maxLength={64}
              pattern=".*\S.*"
            />
            <div>
              {w.answers.map((text, i) => (
                <label key={text}>
                  <input
                    type="radio"
                    name="rsvp"
                    checked={answer === i}
                    onChange={() => setAnswer(i)}
                  />
                  {text}
                </label>
              ))}
            </div>
            <button className={s.next} type="submit">
              {w.confirm}
            </button>
          </>
        )}
        <p>{w.notice}</p>
      </form>
    </Book>
  );
}

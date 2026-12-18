"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Disc3,
  Pause,
  Play,
  RotateCcw,
  Check,
  Music2,
  SkipForward,
  Heart,
  MailOpen,
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  profile as p,
  play as t,
  journey as j,
  type Special,
  stories,
  scenePhoto,
  data,
} from "@/data/invitationData";
import { Edition } from "./Edition";
import { Activity } from "./Experience";
import Souvenir from "./Souvenir";
import s from "./Storybook.module.css";

const serial = (i: number) => String(i + 1).padStart(2, "0");


export default function Storybook({ item }: { item: Special }) {
  const story = stories[item.slug];
  const [page, show] = useState(0),
    [slide, select] = useState(0);
  const [track, setTrack] = useState<number>(story.score);
  const [playing, play] = useState(false),
    [error, fail] = useState(false);
  const [result, set] = useState("");
  const [plan, choose] = useState(-1),
    [day, book] = useState(-1);

  const [elapsed, seek] = useState(0),
    [duration, setDuration] = useState(0);
  const [saving, busy] = useState(false);
  const [failed, warn] = useState(false);
  const audio = useRef<HTMLAudioElement>(null),
    touched = useRef(false);
  const pic = useRef<HTMLImageElement>(null);
  const last = j.stage.length - 1;
  const handmade = item.slug === "kue" || item.slug === "buket";
  const personal = handmade
    ? result
        .split(",")
        .map(
          (i) => (item.slug === "buket" ? t.blossoms : t.toppings)[Number(i)],
        )
        .join(" · ")
    : item.slug === "wisuda" ? "" : result;
  const [heading, note] = story.notes[slide].split("|");
  const record = story.style === "record";

  const recipient = item.slug === "wisuda" && result ? result : story.to;

  function music(id: number) {
    const el = audio.current;
    if (!el) return;
    if (id !== track) {
      // Commit the new source before play() so a later React update cannot cancel playback.
      flushSync(() => setTrack(id));
    }
    el.volume = 0.44;
    el.play().catch((err) => {
      if (err.name !== "AbortError") fail(true);
    });
  }
  function go(to: number) {
    if (to === 1 && !page && !touched.current) music(track);
    if (to === 2 && record) audio.current?.pause();
    if (to === 3 && record && !touched.current) music(track);

    if (to === 0) {
      select(0);
      choose(-1);
      book(-1);
      set("");
      if (audio.current) audio.current.currentTime = 0;
    }
    show(to);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function change(i: number) {
    select(i);
    if (record) {
      const id = (story.score + i) % 3;
      if (touched.current && audio.current?.paused) setTrack(id);
      else music(id);
    }
  }
  function finish(value = "") {
    set(value);
    go(3);
  }
  async function download() {
    busy(true);
    warn(false);
    try {
      const image = pic.current!;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1440;
      const g = canvas.getContext("2d")!;
      g.fillStyle = "#fff8e9";
      g.fillRect(0, 0, 1080, 1440);
      const scale = Math.max(
        1080 / image.naturalWidth,
        720 / image.naturalHeight,
      );
      const w = image.naturalWidth * scale,
        h = image.naturalHeight * scale;
      g.save();
      g.beginPath();
      g.rect(0, 0, 1080, 720);
      g.clip();
      g.drawImage(image, (1080 - w) / 2, (720 - h) / 2, w, h);
      g.restore();
      g.textAlign = "center";
      g.fillStyle = item.tone;
      const label = (v: string, y: number, font: string) => {
        g.font = font;
        g.fillText(v, 540, y, 960);
      };
      label(
        item.name.toUpperCase() + "   /   " + story.issue,
        805,
        "bold 31px sans-serif",
      );
      label(story.plans[plan], 947, "italic 88px Georgia, serif");
      g.fillStyle = "#352d2b";
      label(story.by + "   ×   " + recipient, 1032, "46px Georgia, serif");
      label(j.days[day], 1118, "bold 48px sans-serif");
      if (personal) label(personal, 1200, "34px sans-serif");
      g.setLineDash([16, 12]);
      g.strokeStyle = item.tone;
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(68, 1260);
      g.lineTo(1010, 1260);
      g.stroke();
      label(
        p.brand + "   •   " + j.forward,
        1360,
        "italic 44px Georgia, serif",
      );
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = p.brand + "-" + item.slug + ".png";
      link.click();
    } catch {
      warn(true);
    } finally {
      busy(false);
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <div
        className={s.backdrop}
        style={
          {
            "--accent": item.tone,
            "--tint": item.bg,
            "--tone": item.tone,
            "--scene": item.bg,
          } as CSSProperties
        }
      >
        <main className={s.shell} data-look={story.style} data-page={page}>
          <header>
            <Link aria-label={p.collection} href="/#koleksi">
              <ArrowLeft size={17} />
              {p.collection}
            </Link>
            <audio
              ref={audio}
              src={j.tunes[track][1]}
              preload="none"
              loop
              onTimeUpdate={(e) => {
                if (record) seek(e.currentTarget.currentTime);
              }}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              onPlaying={() => {
                play(true);
                fail(false);
              }}
              onPause={() => play(false)}
              onError={() => fail(true)}
            />
            <div className={s.audio}>
              <button
                aria-label={playing ? j.pause : j.playTrack}
                onClick={() => {
                  touched.current = true;
                  if (playing) audio.current?.pause();
                  else music(track);
                }}
              >
                <Disc3 className={playing ? s.spin : ""} size={18} />
                {j.tunes[track][0]}
                {playing ? <Pause size={13} /> : <Play size={13} />}
              </button>
              <button
                aria-label={j.song}
                onClick={() => {
                  touched.current = true;
                  music((track + 1) % 3);
                }}
              >
                <SkipForward size={15} />
              </button>
            </div>
            {error && <p role="status">{data.unavailable}</p>}
          </header>
          {page !== 0 && (
            <div className={s.progress}>
              <button aria-label={j.previous} onClick={() => go(page - 1)}>
                <ChevronLeft size={16} />
                {j.stage[page]}
              </button>
              {j.stage.map((label, i) => (
                <i key={label} data-passed={i <= page} />
              ))}
              <b>
                {serial(page)} / {serial(last)}
              </b>
            </div>
          )}
          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              key={page}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
            >
              {page === 0 && (
                <>
                  <h1 className="sr-only">{item.name}</h1>
                  <Edition item={item} />
                  <button className={s.entry} onClick={() => go(1)}>
                    {t.start}
                    <ArrowRight size={18} />
                  </button>
                </>
              )}
              {page === 1 && (
                <>
                  <div className={s.kicker}>{story.issue}</div>
                  <h2>{story.headline}</h2>
                  <p>{story.intro}</p>
                  <div className={s.gallery}>
                    <motion.button
                      key={slide}
                      className={s.shot}
                      initial={{ opacity: 0.4, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={(_, info) => {
                        if (Math.abs(info.offset.x) > 40)
                          change((slide + (info.offset.x < 0 ? 1 : 2)) % 3);
                      }}
                      aria-label={j.memory + " · " + j.next}
                      onClick={() => change((slide + 1) % 3)}
                    >
                      <Image
                        src={scenePhoto(story.images[slide])}
                        alt={heading}
                        draggable={false}
                        width={700}
                        height={700}
                        loading="eager"
                      />
                      <b>{serial(slide)} / 03</b>
                      {record && <Music2 size={30} />}
                    </motion.button>
                    <div className={s.strip}>
                      {story.images.map((img, i) => (
                        <button
                          key={img}
                          aria-pressed={slide === i}
                          aria-label={j.memory + " " + (i + 1)}
                          onClick={() => change(i)}
                        >
                          <Image
                            src={scenePhoto(img)}
                            alt=""
                            width={180}
                            height={120}
                          />
                          {record && (
                            <span>{j.tunes[(story.score + i) % 3][0]}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                  {record && (
                    <div className={s.seek}>
                      <span>{j.tunes[track][0]}</span>
                      <input
                        type="range"
                        aria-label={t.seek}
                        min={0}
                        step={0.1}
                        max={duration || 1}
                        value={elapsed}
                        onChange={(e) => {
                          if (audio.current) {
                            audio.current.currentTime = Number(e.target.value);
                            seek(Number(e.target.value));
                          }
                        }}
                      />
                      <span>
                        {Math.floor(elapsed)} / {Math.floor(duration)}s
                      </span>
                    </div>
                  )}
                  <div className={s.caption} aria-live="polite">
                    <h3>{heading}</h3>
                    <p>{note}</p>
                  </div>
                  <button
                    className={s.cta}
                    onClick={() => (slide === 2 ? go(2) : change(slide + 1))}
                  >
                    {slide === 2 ? j.play : j.next}
                    <ArrowRight size={17} />
                  </button>
                </>
              )}
              {page === 2 && <Activity item={item} finish={finish} />}
              {page === 3 && (
                <>
                  <article className={s.letter}>
                    {handmade ? (
                      <div className={s.art}>
                        <Souvenir
                          slug={item.slug}
                          marks={result.split(",").map(Number)}
                        />
                      </div>
                    ) : (
                      <Image
                        className={s.stamp}
                        src={scenePhoto(story.images[slide])}
                        width={180}
                        height={200}
                        alt=""
                      />
                    )}
                    <div className={s.kicker}>
                      {j.for} {recipient}
                    </div>
                    <h2>{item.title}</h2>
                    {result && !handmade && item.slug !== "wisuda" && (
                      <strong>{result}</strong>
                    )}
                    <p>{item.letter}</p>
                    <p>{story.close}</p>
                    <i>{story.by}</i>
                  </article>
                  <button className={s.cta} onClick={() => go(4)}>
                    {j.choose}
                    <MailOpen size={18} />
                  </button>
                  <button className={s.sub} onClick={() => go(2)}>
                    <RotateCcw size={14} />
                    {t.repeat}
                  </button>
                </>
              )}
              {page === 4 && (
                <>
                  <div className={s.kicker}>
                    {story.by} & {recipient}
                  </div>
                  <h2>{j.choose}</h2>
                  <div className={s.plans}>
                    {story.plans.map((name, i) => (
                      <button
                        key={name}
                        aria-pressed={i === plan}
                        onClick={() => choose(i)}
                      >
                        <Image
                          alt=""
                          src={scenePhoto(story.images[i])}
                          width={150}
                          height={120}
                        />
                        {name}
                        {plan === i ? <Check /> : <ChevronRight />}
                      </button>
                    ))}
                  </div>
                  <h3>{j.schedule}</h3>
                  <div className={s.days}>
                    {j.days.map((d, i) => (
                      <button
                        key={d}
                        aria-pressed={day === i}
                        onClick={() => book(i)}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                  <button
                    className={s.cta}
                    disabled={plan < 0 || day < 0}
                    onClick={() => {
                      go(last);
                      confetti({
                        particleCount: 95,
                        spread: 96,
                        disableForReducedMotion: true,
                      });
                    }}
                  >
                    {j.claim}
                    <ArrowRight size={18} />
                  </button>
                </>
              )}
              {page === last && (
                <>
                  <motion.article
                    className={s.ticket}
                    initial={{ rotate: -6, scale: 0.9 }}
                    animate={{ rotate: -1, scale: 1 }}
                  >
                    <Image
                      ref={pic}
                      alt=""
                      width={750}
                      height={500}
                      src={scenePhoto(story.images[plan])}
                      loading="eager"
                    />
                    <div className={s.kicker}>
                      {j.forward} · {item.name}
                    </div>
                    <h2>{story.plans[plan]}</h2>
                    <p>
                      {story.by} & {recipient}
                    </p>
                    <b>{j.days[day]}</b>
                    {personal && <p>{personal}</p>}
                    <footer>
                      <Heart size={17} fill="currentColor" />
                      <i />
                      {p.brand}
                    </footer>
                  </motion.article>
                  <button
                    className={s.cta}
                    disabled={saving}
                    onClick={download}
                  >
                    <Download size={17} />
                    {j.download}
                  </button>
                  <p className={s.disclaimer}>
                    {failed ? j.fallback : j.ticketNotice}
                  </p>
                  <div className={s.links}>
                    <button onClick={() => go(0)}>
                      <RotateCcw size={16} />
                      {j.replay}
                    </button>
                    <Link href={"/?desain=" + item.slug + "#pesan"}>
                      {p.pick}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </>
              )}
            </motion.section>
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}

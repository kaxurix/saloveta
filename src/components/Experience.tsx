"use client";

import { useEffect, useState, useRef, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import {
  ArrowRight,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  Heart,
  Star,
  Rocket,
  Gift,
  Undo2,
} from "lucide-react";
import {
  data,
  profile as p,
  play as t,
  specials,
  type Special,
} from "@/data/invitationData";
import { Book } from "./Demos";
import Souvenir from "./Souvenir";
import s from "./Experience.module.css";

type GameProps = { finish: (value?: string) => void };
const gridPath = [
  [50, 30],
  [70, 13],
  [89, 25],
  [87, 50],
  [69, 69],
  [50, 88],
  [31, 69],
  [13, 50],
  [11, 25],
  [30, 13],
];

function Matching({ finish }: GameProps) {
  const [deck] = useState(() => {
    const cards = [...t.pairs, ...t.pairs];
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  });
  const [flips, turn] = useState<number[]>([]);
  const [matches, keep] = useState<number[]>([]);
  useEffect(() => {
    if (flips.length !== 2) return;
    const id = setTimeout(() => turn([]), 750);
    return () => clearTimeout(id);
  }, [flips]);
  function reveal(i: number) {
    if (flips.length === 2) return;
    if (flips.length && deck[i] === deck[flips[0]]) {
      keep([...matches, flips[0], i]);
      turn([]);
    } else turn([...flips, i]);
  }
  return (
    <>
      <div className={s.cards}>
        {deck.map((symbol, i) => {
          const show = matches.includes(i) || flips.includes(i);
          return (
            <button
              key={i}
              disabled={show}
              aria-label={t.card + " " + (i + 1) + (show ? " " + symbol : "")}
              onClick={() => reveal(i)}
            >
              {show ? symbol : <Star />}
            </button>
          );
        })}
      </div>
      <p>
        {t.found} · {matches.length / 2} / {deck.length / 2}
      </p>
      {matches.length === deck.length && (
        <button onClick={() => finish()}>{t.finish}</button>
      )}
    </>
  );
}

function Orbit({ finish }: GameProps) {
  const [pos, move] = useState(12);
  const rocks = [2, 5, 8, 11, 14];
  return (
    <>
      <div className={s.orbit}>
        {Array.from({ length: 16 }, (_, i) => (
          <div key={i}>
            {i === pos ? (
              <Rocket fill="#ffad6c" />
            ) : i === 3 ? (
              <Heart fill="#fc536c" />
            ) : rocks.includes(i) ? (
              <b />
            ) : null}
          </div>
        ))}
      </div>
      <div className={s.buttons}>
        {[ArrowUp, ArrowLeft, ArrowRight, ArrowDown].map((Icon, i) => {
          const next = pos + [-4, -1, 1, 4][i];
          const blocked =
            next < 0 ||
            next >= 16 ||
            rocks.includes(next) ||
            (i === 1 && pos % 4 === 0) ||
            (i === 2 && pos % 4 === 3);
          return (
            <button
              key={i}
              disabled={blocked}
              aria-label={t.directions[i]}
              onClick={() => (next === 3 ? finish() : move(next))}
            >
              <Icon />
            </button>
          );
        })}
      </div>
    </>
  );
}

function Pulse({ finish }: GameProps) {
  const [progress, fill] = useState(0);
  const [holding, hold] = useState(false);
  const complete = progress >= 100;
  useEffect(() => {
    if (!holding || complete) return;
    let previous = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const elapsed = now - previous;
      previous = now;
      fill((n) => Math.min(100, n + elapsed / 21));
    }, 35);
    return () => clearInterval(id);
  }, [holding, complete]);
  return (
    <>
      <div className={s.pulse} style={{ scale: 0.75 + progress / 360 }}>
        <Souvenir slug="detak" />
      </div>
      <progress max={100} value={progress} aria-label={t.filled} />
      <b>{Math.floor(progress)}%</b>
      {progress >= 100 ? (
        <button key="letter" onClick={() => finish()}>
          {t.finish}
        </button>
      ) : (
        <button
          key="pulse"
          className={s.hold}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            hold(true);
          }}
          onLostPointerCapture={() => hold(false)}
          onPointerCancel={() => hold(false)}
          onPointerUp={() => hold(false)}
          onBlur={() => hold(false)}
          onClick={() => fill((n) => Math.min(100, n + 10))}
        >
          {t.hold}
        </button>
      )}
    </>
  );
}

function Melody({ finish }: GameProps) {
  const audio = useRef<AudioContext | null>(null);
  const timers = useRef<number[]>([]);
  const [lit, light] = useState(-1);
  const [playing, play] = useState(false);
  const [step, set] = useState(0);
  const [wrong, warn] = useState(false);
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      void audio.current?.close();
    },
    [],
  );
  function sound(i: number) {
    if (!window.AudioContext) return;
    const ctx = (audio.current ??= new AudioContext());
    void ctx.resume();
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      now = ctx.currentTime;
    osc.frequency.value = [261.63, 329.63, 392, 493.88][i];
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(now + 0.5);
  }
  function listen() {
    play(true);
    warn(false);
    set(0);
    function ring(i: number) {
      if (i === t.rhythm.length) {
        play(false);
        return;
      }
      light(t.rhythm[i]);
      sound(t.rhythm[i]);
      timers.current.push(
        window.setTimeout(() => light(-1), 450),
        window.setTimeout(() => ring(i + 1), 650),
      );
    }
    ring(0);
  }
  return (
    <>
      <div className={s.record} data-playing={playing}>
        <Souvenir slug="piringan" />
      </div>
      <button disabled={playing} onClick={listen}>
        {t.listen}
      </button>
      <div className={s.buttons}>
        {t.tune.map((label, i) => (
          <button
            key={label}
            disabled={playing}
            data-lit={lit === i}
            onClick={() => {
              sound(i);
              const hit = i === t.rhythm[step];
              warn(!hit);
              if (hit) {
                if (step + 1 === t.rhythm.length) finish();
                else set(step + 1);
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <p role="status">
        {wrong ? t.wrong : t.score + " · " + step + " / " + t.rhythm.length}
      </p>
    </>
  );
}

function Activity({ item, finish }: GameProps & { item: Special }) {
  const [marks, set] = useState<number[]>([]);
  const [name, write] = useState("");
  const [position, visit] = useState(-1);
  const n = marks.length;
  const slug = item.slug;
  const art = (
    <div className={s.art}>
      <Souvenir slug={slug} marks={marks} />
    </div>
  );
  const end = (
    <button
      onClick={() =>
        finish(slug === "kue" || slug === "buket" ? marks.join(",") : "")
      }
    >
      {t.finish}
      <ArrowRight size={18} />
    </button>
  );
  switch (slug) {
    case "detak":
      return <Pulse finish={finish} />;
    case "piringan":
      return <Melody finish={finish} />;
    case "roket":
      return <Orbit finish={finish} />;
    case "labu":
      return <Matching finish={finish} />;
    case "botol":
      return (
        <>
          <motion.button
            key={n}
            className={s.bottle}
            aria-label={t.shake}
            animate={{ rotate: n ? [0, -19, 19, -11, 9, 0] : 0 }}
            onClick={() => (n === 2 ? finish() : set([...marks, n]))}
          >
            <Souvenir slug={slug} />
          </motion.button>
          <b>
            {t.shake} · {n} / 3
          </b>
        </>
      );
    case "bulan":
      return (
        <>
          <div className={s.sky}>
            <svg viewBox="0 0 100 100" aria-hidden>
              <polyline
                fill="none"
                stroke="#ffce58"
                strokeWidth=".7"
                points={[
                  ...gridPath.slice(0, n),
                  ...(n === gridPath.length ? [gridPath[0]] : []),
                ]
                  .map((point) => point.join(","))
                  .join(" ")}
              />
            </svg>
            {gridPath.map(([x, y], j) => (
              <button
                style={{ left: x + "%", top: y + "%" }}
                key={j}
                disabled={j < n}
                aria-label={t.stars + " " + (j + 1)}
                onClick={() => {
                  if (j === n) {
                    set([...marks, j]);
                    visit(-1);
                  } else visit(j);
                }}
              >
                {j < n ? <Star fill="#ffce58" /> : j + 1}
              </button>
            ))}
          </div>
          {position >= 0 && <p role="status">{t.wrong}</p>}
          {n === gridPath.length && end}
        </>
      );
    case "buket":
    case "kue": {
      const count = slug === "kue" ? 5 : 3;
      const options = slug === "kue" ? t.toppings : t.blossoms;
      return (
        <>
          {art}
          <div className={s.palette}>
            {options.map((label, i) => (
              <button
                key={label}
                title={label}
                aria-label={label}
                style={{ background: t.colors[i] }}
                disabled={n === count}
                onClick={() => set([...marks, i])}
              />
            ))}
          </div>
          <div className={s.buttons}>
            <button
              disabled={!n}
              aria-label={data.back}
              onClick={() => set(marks.slice(0, -1))}
            >
              <Undo2 size={18} />
            </button>
            {n === count ? (
              end
            ) : (
              <b>
                {options[marks[n - 1]]} · {n} / {count}
              </b>
            )}
          </div>
        </>
      );
    }
    case "kafe":
      return (
        <>
          {art}
          <b>
            {[t.drinks[marks[0]], t.milks[marks[1]]]
              .filter(Boolean)
              .join(" + ")}
          </b>
          <div className={s.buttons}>
            {n < 2 ? (
              (n ? t.milks : t.drinks).map((label, i) => (
                <button key={label} onClick={() => set([...marks, i])}>
                  {label}
                </button>
              ))
            ) : (
              <button
                onClick={() =>
                  finish(t.drinks[marks[0]] + " · " + t.milks[marks[1]])
                }
              >
                {t.mix}
              </button>
            )}
          </div>
        </>
      );
    case "kamera":
      return (
        <>
          <div className={s.photos}>
            {n === 0
              ? art
              : data.memories.slice(0, n).map((photo, i) => (
                  <motion.figure
                    key={photo.src}
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: i * 6, rotate: [-7, 6, -2][i], opacity: 1 }}
                  >
                    <Image
                      width={360}
                      height={360}
                      alt={photo.title}
                      src={photo.src}
                    />
                    <figcaption>{photo.title}</figcaption>
                  </motion.figure>
                ))}
          </div>
          {n < data.memories.length ? (
            <button onClick={() => set([...marks, n])}>
              {t.develop} · {n + 1} / {data.memories.length}
            </button>
          ) : (
            end
          )}
        </>
      );
    case "ayah":
      return (
        <>
          {position < 0 ? (
            art
          ) : (
            <motion.blockquote
              key={position}
              initial={{ rotate: -4, y: 10 }}
              animate={{ rotate: 1, y: 0 }}
            >
              {t.notes[position]}
            </motion.blockquote>
          )}
          <div className={s.buttons}>
            {t.dad.map((label, i) => (
              <button
                aria-pressed={marks.includes(i)}
                key={label}
                onClick={() => {
                  visit(i);
                  if (!marks.includes(i)) set([...marks, i]);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {n === t.dad.length && end}
        </>
      );
    case "wisuda":
      return (
        <>
          {art}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim()) finish(name.trim());
            }}
          >
            <input
              placeholder={t.name}
              aria-label={t.name}
              required
              maxLength={32}
              value={name}
              onChange={(e) => write(e.target.value)}
            />
            <button disabled={!name.trim()}>{t.print}</button>
          </form>
        </>
      );
    case "kado":
      return (
        <>
          {art}
          <div className={s.buttons}>
            {t.treats.map((gift, i) => (
              <button
                key={gift}
                aria-label={t.gift + " " + (i + 1)}
                onClick={() => finish(gift)}
              >
                <Gift /> {i + 1}
              </button>
            ))}
          </div>
        </>
      );
  }
}

export default function Experience({ item }: { item: Special }) {
  const [result, set] = useState<string | null>(null);
  const handmade = item.slug === "kue" || item.slug === "buket";
  const next =
    specials[
      (specials.findIndex((entry) => entry.slug === item.slug) + 1) %
        specials.length
    ];
  const theme = { "--tone": item.tone, "--scene": item.bg } as CSSProperties;
  function finish(message = "") {
    set(message);
    window.scrollTo(0, 0);
    confetti({
      particleCount: 68,
      spread: 85,
      origin: { y: 0.68 },
      disableForReducedMotion: true,
    });
  }
  return (
    <div style={theme} data-story={item.slug} className={s.scene}>
      <Book
        theme={s.book}
        silentStart={item.slug === "piringan"}
        start={t.start}
        cover={
          <>
            <small>{p.filters[item.category]}</small>
            <h1>{item.name}</h1>
            <div className={s.poster}>
              <Souvenir slug={item.slug} />
            </div>
            <p>{item.detail}</p>
          </>
        }
      >
        {result === null ? (
          <div className={s.stage}>
            <h1>{item.name}</h1>
            <p>{item.action}</p>
            <Activity item={item} finish={finish} />
          </div>
        ) : (
          <>
            <motion.article
              className={s.note}
              initial={{ scale: 0.86, rotate: 4 }}
              animate={{ scale: 1, rotate: -1 }}
            >
              {handmade ? (
                <div className={s.keepsake}>
                  <Souvenir
                    slug={item.slug}
                    marks={result.split(",").map(Number)}
                  />
                </div>
              ) : (
                <Heart fill="currentColor" />
              )}
              <h1>{item.title}</h1>
              {result && !handmade && <b>{result}</b>}
              <p>{item.letter}</p>
              <em>{t.letter}</em>
            </motion.article>
            <div className={s.buttons}>
              <button onClick={() => set(null)}>
                <RotateCcw size={16} />
                {t.repeat}
              </button>
              <Link href={"/demo/" + next.slug}>
                {t.onward}
                <ArrowRight size={16} />
              </Link>
            </div>
            <Link className={s.order} href={"/?desain=" + item.slug + "#pesan"}>
              {p.pick}
            </Link>
          </>
        )}
      </Book>
    </div>
  );
}

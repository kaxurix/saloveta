"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Shuffle,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Heart,
  Link2,
  Menu,
  MessageCircle,
  Play,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { Edition } from "./Edition";
import {
  profile as p,
  designs,
  wedding,
  data,
  specials,
} from "@/data/invitationData";
import { LovePost, Postmark } from "./LovePost";
import { Oyen } from "./Oyen";
import s from "./Profile.module.css";

function Order({
  picked,
  clear,
}: {
  picked: number | null;
  clear: () => void;
}) {
  const design = picked === null ? null : designs[picked];
  const [service, select] = useState(0);
  const [note, write] = useState("");
  const [receipt, report] = useState({ message: "", status: "" });
  const message = [
    p.message +
      " " +
      p.services[design?.service ?? service].name.toLowerCase() +
      ".",
    design && p.picked + " • " + design.name,
    note.trim(),
  ]
    .filter(Boolean)
    .join("\n");
  const status = receipt.message === message ? receipt.status : "";
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      report({ message, status: p.copied });
    } catch {
      report({ message, status: p.manual });
    }
  }
  return (
    <section id="pesan" className={s.form}>
      <h2>{p.formTitle}</h2>
      <fieldset className="grid grid-cols-2 gap-2">
        <legend className="sr-only">{p.serviceLabel}</legend>
        {p.services.map(({ name }, i) => (
          <label className={s.choice} key={name}>
            <input
              type="radio"
              name="service"
              checked={(design?.service ?? service) === i}
              onChange={() => {
                clear();
                select(i);
              }}
            />
            {name}
          </label>
        ))}
      </fieldset>
      {design && (
        <div className={s.selection}>
          <Heart size={16} fill="currentColor" />
          {design.name}
          <button
            aria-label={p.remove}
            onClick={() => {
              select(design.service);
              clear();
            }}
          >
            <X size={18} />
          </button>
        </div>
      )}
      <label className="mt-6 block text-sm font-semibold" htmlFor="note">
        {p.noteLabel}
      </label>
      <textarea
        id="note"
        rows={4}
        maxLength={650}
        value={note}
        placeholder={p.example}
        onChange={(event) => {
          write(event.target.value);
        }}
      />
      {p.whatsapp ? (
        <a
          className={s.primary}
          href={`https://wa.me/${p.whatsapp}?text=${encodeURIComponent(message)}`}
        >
          <MessageCircle size={19} />
          {p.send}
        </a>
      ) : (
        <>
          <button className={s.primary} onClick={copy}>
            <Copy size={17} />
            {p.copy}
          </button>
          <p role="status">{status || p.draft}</p>
          {status === p.manual && (
            <textarea
              aria-label={p.copy}
              readOnly
              value={message}
              onFocus={(e) => e.target.select()}
            />
          )}
        </>
      )}
    </section>
  );
}

function Share({ href }: { href: string }) {
  const [url, show] = useState("");
  const [copied, mark] = useState(false);
  async function share() {
    const link = new URL(href, location.origin).href;
    try {
      await navigator.clipboard.writeText(link);
      mark(true);
      setTimeout(() => mark(false), 2500);
    } catch {
      show(link);
    }
  }
  return (
    <>
      <button
        onClick={share}
        aria-label={copied ? p.shared : p.share}
        title={p.share}
      >
        {copied ? <Check size={19} /> : <Link2 size={19} />}
        {copied && <span role="status">{p.shared}</span>}
      </button>
      {url && (
        <input
          readOnly
          aria-label={p.share}
          value={url}
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  );
}

function Cover({ index }: { index: number }) {
  if (index >= 3) return <Edition item={specials[index - 3]} />;
  if (index === 0) return <Oyen parcel mood={1} />;
  if (index === 1)
    return (
      <>
        {[p.photos[0], data.memories[1]].map(({ src }) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={320}
            height={320}
            loading="eager"
          />
        ))}
        <Heart fill="currentColor" stroke="white" size={48} />
      </>
    );
  return (
    <>
      <Image
        src={p.photos[1].src}
        alt={p.photos[1].alt}
        width={640}
        height={680}
        loading="eager"
      />
      <i>{wedding.title}</i>
    </>
  );
}

function Spotlight() {
  const [slide, set] = useState(0);
  const featured = [1, 3, 7, 4, 5];
  const index = featured[slide],
    item = designs[index];
  const art = specials[index - 3];
  return (
    <div className={s.feature}>
      <Link
        className={s.art}
        href={item.href}
        aria-label={p.hint + " " + item.name}
      >
        <motion.div
          key={slide}
          initial={false}
          animate={{ rotate: slide % 2 ? -2 : 0 }}
          whileTap={{ scale: 0.94 }}
        >
          {slide === 0 ? (
            <LovePost />
          ) : (
            <div className={s.featureArt} style={{ backgroundColor: art.bg }}>
              <Edition item={art} />
            </div>
          )}
        </motion.div>
      </Link>
      <div className={s.dots}>
        <button
          aria-label={p.prev}
          onClick={() => set((slide + featured.length - 1) % featured.length)}
        >
          <ChevronLeft size={18} />
        </button>
        <Link href={item.href} aria-live="polite">
          <Play size={13} fill="currentColor" />
          {item.name}
        </Link>
        <button
          aria-label={p.next}
          onClick={() => set((slide + 1) % featured.length)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

function priority(index: number) {
  const picks = [7, 4, 3, 9];
  return picks.includes(index) ? picks.indexOf(index) : index + picks.length;
}

const favoritesKey = "saloveta:favorites";
function Collection({ pick }: { pick: (i: number) => void }) {
  const [filter, set] = useState(0);
  const [query, search] = useState("");
  const [favorites, save] = useState<string[]>([]);
  const [savedOnly, limit] = useState(false);
  useEffect(() => {
    function restore() {
      try {
        const found: unknown = JSON.parse(
          localStorage.getItem(favoritesKey) ?? "[]",
        );
        if (Array.isArray(found))
          save(found.filter((href) => designs.some((d) => d.href === href)));
      } catch {
        /* Private browsing may block storage. */
      }
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);
  function toggle(href: string) {
    const next = favorites.includes(href)
      ? favorites.filter((item) => item !== href)
      : [...favorites, href];
    save(next);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(next));
    } catch {
      /* In-memory list stays available. */
    }
  }
  const visible = designs
    .map((item, i) => ({ ...item, i }))
    .sort((a, b) => priority(a.i) - priority(b.i))
    .filter(
      ({ category, name, detail, href }) =>
        (!filter || filter === category) &&
        (!savedOnly || favorites.includes(href)) &&
        [name, detail, p.filters[category]]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
  return (
    <section className={s.collection} id="koleksi">
      <div className={s.heading}>
        <h2>
          {p.collectionTitle}
          <span aria-hidden>✳</span>
        </h2>
        <div className={s.tools}>
          <label>
            <Search size={18} />
            <input
              type="search"
              value={query}
              aria-label={p.search}
              placeholder={p.search}
              onChange={(e) => search(e.target.value)}
            />
          </label>
          <button aria-pressed={savedOnly} onClick={() => limit(!savedOnly)}>
            <Heart size={17} fill={savedOnly ? "currentColor" : "none"} />
            {p.favorites} {favorites.length}
          </button>
        </div>
      </div>
      <div className={s.filters}>
        {p.filters.map((name, i) => (
          <button key={name} aria-pressed={filter === i} onClick={() => set(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className={s.result}>
        <span aria-live="polite">
          {visible.length} {p.count}
        </span>
        <button
          disabled={!visible.length}
          onClick={() => {
            location.assign(
              visible[Math.floor(Math.random() * visible.length)].href,
            );
          }}
        >
          <Shuffle size={16} />
          {p.surprise}
        </button>
      </div>
      {!visible.length && (
        <div className={s.empty}>
          <Heart size={38} />
          <p>{savedOnly && !favorites.length ? p.emptySaved : p.empty}</p>
          <button
            className={s.primary}
            onClick={() => {
              limit(false);
              set(0);
              search("");
            }}
          >
            {p.clear}
          </button>
        </div>
      )}
      <div className={s.grid}>
        {visible.map(({ href, name, detail, category, i }) => {
          const saved = favorites.includes(href);
          const art = specials[i - 3];
          return (
            <motion.article key={href} layout="position" initial={false}>
              <Link
                prefetch={false}
                href={href}
                className={s.cover}
                data-design={i}
                style={art ? { backgroundColor: art.bg } : undefined}
                aria-label={p.preview + " " + name}
              >
                <Cover index={i} />
                <span>
                  <Play size={13} fill="currentColor" />
                  {p.preview}
                </span>
              </Link>
              <button
                className={s.save}
                aria-pressed={saved}
                aria-label={(saved ? p.unsave : p.save) + " " + name}
                onClick={() => toggle(href)}
              >
                <Heart size={18} fill={saved ? "currentColor" : "none"} />
              </button>
              <div className={s.row}>
                <strong>{p.filters[category]}</strong>
                <Share href={href} />
              </div>
              <h3>
                <Link prefetch={false} href={href}>
                  {name}
                </Link>
              </h3>
              <p>{detail}</p>
              <a href="#pesan" onClick={() => pick(i)}>
                {p.pick}
                <ArrowUpRight size={17} />
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default function Profile() {
  const [open, toggle] = useState(false);
  const [picked, pick] = useState<number | null>(null);
  useEffect(() => {
    function fromUrl() {
      const slug = new URLSearchParams(location.search).get("desain");
      if (!slug) return;
      const i = designs.findIndex((d) => d.href === "/demo/" + slug);
      if (i >= 0) {
        pick(i);
        const url = new URL(location.href);
        url.searchParams.delete("desain");
        history.replaceState(history.state, "", url);
      }
    }
    fromUrl();
    window.addEventListener("popstate", fromUrl);
    return () => window.removeEventListener("popstate", fromUrl);
  }, []);
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 240, damping: 22 }}
    >
      <main id="awal" className={s.page}>
        <header
          className={s.bar}
          onKeyDown={(e) => {
            if (e.key === "Escape") toggle(false);
          }}
        >
          <a href="#awal" className={s.brand} onClick={() => toggle(false)}>
            <Postmark />
            {p.brand}
          </a>
          <nav data-open={open} onClick={() => toggle(false)}>
            <a href="#koleksi">{p.collection}</a>
            <a href="#cara">{p.how}</a>
            <a href="#faq">{p.faq}</a>
          </nav>
          <a className={s.primary} href="#pesan" onClick={() => toggle(false)}>
            {p.order}
            <ArrowUpRight size={18} />
          </a>
          <button
            aria-label={open ? p.close : p.menu}
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </header>
        <div className={s.hero} onClick={() => toggle(false)}>
          <div className={s.copy}>
            <div className={s.label}>
              <Sparkles size={17} fill="currentColor" />
              {p.intro}
            </div>
            <h1>
              {p.headline}
              <br />
              <em>
                {p.accent}
                <svg viewBox="0 0 280 17" aria-hidden>
                  <path
                    d="M3 13Q115-5 277 10Q132 4 84 15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </em>
            </h1>
            <p>{p.lead}</p>
            <div className={s.actions}>
              <a href="#koleksi" className={s.primary}>
                {p.explore} {designs.length} {p.designsLabel}
                <ArrowRight size={19} />
              </a>
              <Link href={designs[7].href}>
                <Play size={15} fill="currentColor" />
                {p.demo}
              </Link>
            </div>
          </div>
          <Spotlight />
        </div>
        <Collection pick={pick} />
        <div className={s.order}>
          <section id="cara" className={s.steps}>
            <h2>{p.how}</h2>
            <ol>
              {p.steps.map(([name, text], i) => (
                <li key={name}>
                  <span>{i + 1}</span>
                  <div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <Order picked={picked} clear={() => pick(null)} />
        </div>
        <section className={s.faq} id="faq">
          <h2>{p.faq}</h2>
          {p.questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <footer>
          <span className={s.brand}>
            <Postmark />
            {p.brand}
          </span>
          <a href="#awal" aria-label={p.top} className="disc">
            <ArrowUp size={20} />
          </a>
        </footer>
      </main>
    </MotionConfig>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import {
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
import { profile as p, designs, wedding, data } from "@/data/invitationData";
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

function Collection({ pick }: { pick: (i: number) => void }) {
  const [filter, set] = useState(0);
  return (
    <section className={s.collection} id="koleksi">
      <div className={s.heading}>
        <h2>
          {p.collectionTitle}
          <span aria-hidden>✳</span>
        </h2>
        <div className={s.filters}>
          {p.filters.map((name, i) => (
            <button
              key={name}
              aria-pressed={filter === i}
              onClick={() => set(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className={s.grid}>
        {designs.map(({ href, name, detail }, i) =>
          filter && filter !== i + 1 ? null : (
            <motion.article key={href} layout="position" initial={false}>
              <Link
                href={href}
                className={s.cover}
                data-design={i}
                aria-label={p.preview + " " + name}
              >
                <Cover index={i} />
                <span>
                  <Play size={13} fill="currentColor" />
                  {p.preview}
                </span>
              </Link>
              <div className={s.row}>
                <h3>
                  <Link href={href}>{name}</Link>
                </h3>
                <Share href={href} />
              </div>
              <p>{detail}</p>
              <a href="#pesan" onClick={() => pick(i)}>
                {p.pick}
                <ArrowUpRight size={17} />
              </a>
            </motion.article>
          ),
        )}
      </div>
    </section>
  );
}

export default function Profile() {
  const [open, toggle] = useState(false);
  const [picked, pick] = useState<number | null>(null);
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
                {p.explore}
                <ArrowRight size={19} />
              </a>
              <Link href={designs[0].href}>
                <Play size={15} fill="currentColor" />
                {p.demo}
              </Link>
            </div>
          </div>
          <Link
            className={s.art}
            href={designs[1].href}
            aria-label={p.hint + " " + designs[1].name}
          >
            <LovePost />
          </Link>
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

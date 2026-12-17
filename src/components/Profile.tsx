"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowRight, ArrowUp, ArrowUpRight, Copy, Heart, Mail,
  Menu, MessageCircle, X,
} from "lucide-react";
import { profile as p } from "@/data/invitationData";
import { Envelope } from "./Gate";
import styles from "./Profile.module.css";

function Order() {
  const [service, select] = useState(0);
  const [note, write] = useState("");
  const [status, report] = useState("");
  const message = [p.message + " " + p.services[service].name.toLowerCase() + ".", note.trim()]
    .filter(Boolean).join("\n");
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      report(p.copied);
    } catch {
      report(p.manual);
    }
  }
  return (
    <section id="pesan" className={styles.block}>
      <small>{p.order}</small>
      <h2>{p.formTitle}</h2>
      <fieldset className="grid grid-cols-2 gap-2">
        <legend className="sr-only">{p.serviceLabel}</legend>
        {p.services.map(({name}, i) => (
          <label className={styles.choice} key={name}>
            <input type="radio" name="service" checked={service === i}
              onChange={() => {select(i); report("")}} />
            {name}
          </label>
        ))}
      </fieldset>
      <label className="mt-6 block text-sm font-semibold" htmlFor="note">{p.noteLabel}</label>
      <textarea id="note" rows={4} maxLength={650} value={note} placeholder={p.example}
        onChange={event => {write(event.target.value); report("")}} />
      {p.whatsapp ? (
        <a className="cta" href={`https://wa.me/${p.whatsapp}?text=${encodeURIComponent(message)}`}>
          <MessageCircle size={19}/>{p.send}
        </a>
      ) : (
        <>
          <button className="cta" onClick={copy}><Copy size={17}/>{p.copy}</button>
          <p role="status" className="mt-5 text-center">{status || p.draft}</p>
          {status === p.manual && <textarea aria-label={p.copy} readOnly value={message} onFocus={e => e.target.select()} />}
        </>
      )}
    </section>
  );
}

export default function Profile() {
  const [open, toggle] = useState(false);
  return (
    <MotionConfig reducedMotion="user" transition={{type:"spring", stiffness:240, damping:22}}>
      <main id="awal" className={`${styles.page} mx-auto min-h-screen max-w-[430px] overflow-clip`}>
        <header className={styles.bar} onKeyDown={e => {if (e.key === "Escape") toggle(false)}}>
          <a href="#awal" className={styles.brand} onClick={() => toggle(false)}>
            <Mail size={29} strokeWidth={1.7}/>{p.brand}
          </a>
          <button aria-label={open ? p.close : p.menu} aria-expanded={open}
            className="disc" onClick={() => toggle(!open)}>
            {open ? <X size={21}/> : <Menu size={21}/>}
          </button>
          <AnimatePresence>
            {open && (
              <motion.nav initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}}
                exit={{opacity:0,y:-12}} onClick={() => toggle(false)}>
                <a href="#tentang">{p.about}<ArrowRight/></a>
                <a href="#cara">{p.how}<ArrowRight/></a>
                <a href="#pesan">{p.order}<ArrowRight/></a>
                <Link href="/ucapan">{p.demo}<ArrowUpRight/></Link>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>
        <div className={styles.hero}>
          <small>{p.intro}</small>
          <h1>{p.headline}<br/><em>{p.accent}</em></h1>
          <div className={styles.album}>
            {p.photos.map((photo,i) => (
              <motion.figure key={photo.src} initial={{y:18, rotate:0}}
                animate={{y:0, rotate:i ? 10 : -10}} whileHover={{y:-6}}>
                <Image src={photo.src} alt={photo.alt} width={640} height={680} loading="eager"/>
                <figcaption>{photo.caption}</figcaption>
              </motion.figure>
            ))}
            <motion.div className={styles.letter} initial={{scale:.82}} animate={{scale:1}}>
              <Envelope/>
            </motion.div>
            <Heart className={styles.heart} aria-hidden/>
          </div>
          <p>{p.lead}</p>
          <Link href="/ucapan" className="cta">{p.demo}<ArrowRight size={19}/></Link>
          <a href="#pesan" className={styles.order}>{p.order}<ArrowUpRight size={17}/></a>
        </div>
        <section id="tentang" className={styles.block}>
          <small>{p.about}</small>
          <h2>{p.aboutTitle}</h2>
          <p>{p.description}</p>
          {p.services.map(item => (
            <div key={item.name} className={styles.service}>
              <h3>{item.name}</h3><p>{item.text}</p>
            </div>
          ))}
        </section>
        <section id="cara" className={styles.block}>
          <h2>{p.how}</h2>
          <ol>
            {p.steps.map(([name,text],i) => (
              <li key={name} className="flex items-start gap-4 mt-6">
                <span>{String(i+1).padStart(2,"0")}</span>
                <div><h3>{name}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </section>
        <Order/>
        <footer className="flex items-center justify-between p-6">
          <span className={styles.brand}>{p.brand}</span>
          <a href="#awal" aria-label={p.top} className="disc"><ArrowUp size={20}/></a>
        </footer>
      </main>
    </MotionConfig>
  );
}

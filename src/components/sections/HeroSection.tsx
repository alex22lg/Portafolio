"use client";
import Link from "next/link";
import { hero, artist } from "@/content";
import styles from "./HeroSection.module.css";

const BLOBS = [
  { w: 260, h: 180, top: "8%",  left: "62%", color: "rgba(255,214,0,0.28)",  rot: "12deg"  },
  { w: 200, h: 200, top: "55%", left: "75%", color: "rgba(233,30,140,0.18)", rot: "-8deg"  },
  { w: 180, h: 140, top: "70%", left: "5%",  color: "rgba(21,101,192,0.15)", rot: "20deg"  },
  { w: 150, h: 150, top: "20%", left: "85%", color: "rgba(232,34,10,0.12)",  rot: "-5deg"  },
  { w: 320, h: 100, top: "88%", left: "40%", color: "rgba(46,125,50,0.13)",  rot: "3deg"   },
];

const DOODLES = [
  { char: "★", x: "68%",  y: "15%", size: "3.8rem", color: "var(--crayon-yellow)", rot: "14deg",  delay: "0.2s", stroke: true },
  { char: "★", x: "82%",  y: "58%", size: "2.2rem", color: "var(--crayon-pink)",   rot: "-9deg",  delay: "0.4s", stroke: false },
  { char: "✦", x: "90%",  y: "30%", size: "1.6rem", color: "var(--crayon-red)",    rot: "22deg",  delay: "0.6s", stroke: false },
  { char: "◆", x: "5%",   y: "78%", size: "1.8rem", color: "var(--crayon-blue)",   rot: "-18deg", delay: "0.8s", stroke: false },
  { char: "✿", x: "76%",  y: "82%", size: "2.6rem", color: "var(--crayon-green)",  rot: "5deg",   delay: "0.3s", stroke: false },
  { char: "●", x: "58%",  y: "6%",  size: "0.9rem", color: "var(--crayon-orange)", rot: "0deg",   delay: "1s",   stroke: false },
  { char: "★", x: "12%",  y: "35%", size: "1.3rem", color: "var(--crayon-yellow)", rot: "30deg",  delay: "0.7s", stroke: false },
  { char: "✦", x: "48%",  y: "92%", size: "1.5rem", color: "var(--crayon-pink)",   rot: "-12deg", delay: "0.9s", stroke: false },
  { char: "〇", x: "93%",  y: "72%", size: "2rem",   color: "var(--crayon-blue)",   rot: "8deg",   delay: "0.5s", stroke: false },
];

const SQUIGGLES = [
  { d: "M0,10 Q30,3 60,10 Q90,17 120,10 Q150,3 180,10 Q210,17 240,10 Q270,3 300,10 Q330,17 360,10", color: "var(--crayon-red)", bottom: "22%", left: "55%", w: "360px", delay: "0.8s" },
  { d: "M0,8 Q25,2 50,8 Q75,14 100,8 Q125,2 150,8 Q175,14 200,8", color: "var(--crayon-blue)", top: "42%", left: "2%", w: "200px", delay: "1s" },
];

export default function HeroSection() {
  const lines = hero.heading.split("\n");

  return (
    <section className={styles.hero} aria-label="Presentación">

      {BLOBS.map((b, i) => (
        <div
          key={i}
          className={styles.blob}
          aria-hidden="true"
          style={{
            width: b.w,
            height: b.h,
            top: b.top,
            left: b.left,
            background: b.color,
            transform: `rotate(${b.rot})`,
            borderRadius: "40% 60% 55% 45% / 50% 40% 60% 50%",
          }}
        />
      ))}

      {DOODLES.map((d, i) => (
        <span
          key={i}
          className={styles.doodle}
          aria-hidden="true"
          style={{
            left: d.x,
            top: d.y,
            fontSize: d.size,
            color: d.color,
            transform: `rotate(${d.rot})`,
            animationDelay: d.delay,
            WebkitTextStroke: d.stroke ? `2px var(--ink)` : undefined,
          }}
        >
          {d.char}
        </span>
      ))}

      {SQUIGGLES.map((s, i) => (
        <svg
          key={i}
          className={styles.squiggle}
          viewBox="0 0 360 20"
          aria-hidden="true"
          style={{
            width: s.w,
            top: s.top,
            bottom: s.bottom,
            left: s.left,
            opacity: 0.65,
            animationDelay: s.delay,
            animation: `${styles.fadeIn ?? 'none'} 0.7s ${s.delay} both`,
          }}
        >
          <path d={s.d} fill="none" stroke={s.color} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      ))}

      <div className={styles.content}>
        <p className={styles.eyebrow}>{hero.eyebrow}</p>

        <h1 className={styles.heading}>
          {lines.map((line, i) => (
            <span
              key={i}
              className={styles.headingLine}
              style={{ animationDelay: `${0.1 + i * 0.15}s` }}
            >
              {i === 0 ? (
                <span className={styles.headingAccent}>{line}</span>
              ) : (
                line
              )}
            </span>
          ))}
        </h1>

        <p className={styles.subheading}>
          {hero.subheading.split(" · ").map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </p>

        <p className={styles.bio}>{artist.bio}</p>

        <div className={styles.ctas}>
          <Link href={hero.cta.primary.href} className={styles.ctaPrimary}>
            {hero.cta.primary.label} →
          </Link>
          <Link href={hero.cta.secondary.href} className={styles.ctaSecondary}>
            {hero.cta.secondary.label}
          </Link>
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span className={styles.scrollText}>scroll</span>
        <span className={styles.scrollArrow}>↓</span>
      </div>
    </section>
  );
}

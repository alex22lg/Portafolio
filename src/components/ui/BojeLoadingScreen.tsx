"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./BojeLoadingScreen.module.css";

interface Props {
  onComplete?: () => void;
  duration?: number;
}

export default function BojeLoadingScreen({ onComplete, duration = 2600 }: Props) {
  const [phase, setPhase] = useState<"in" | "visible" | "out">("in");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("visible"), 200);
    const t2 = setTimeout(() => setPhase("out"),     duration);
    const t3 = setTimeout(() => onComplete?.(),      duration + 420);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [duration, onComplete]);

  return (
    <div
      className={`${styles.root} ${phase === "out" ? styles.out : ""}`}
      aria-label="Cargando universo BOJEDADES"
      aria-live="polite"
    >
      <div className={styles.scanlines} aria-hidden />

      <CornerCross pos="tl" color="#FF0000" />
      <CornerCross pos="br" color="#0000FF" />

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <defs>
          <filter id="boje-idle" x="-5%" y="-10%" width="110%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency=".015 .03"
              numOctaves="2" seed="5" result="w"/>
            <feDisplacementMap in="SourceGraphic" in2="w" scale="3"
              xChannelSelector="R" yChannelSelector="G"/>
          </filter>
          <filter id="boje-glitch-r" x="-5%" y="-10%" width="115%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency=".04 .06"
              numOctaves="2" seed="12" result="w"/>
            <feDisplacementMap in="SourceGraphic" in2="w" scale="8"
              xChannelSelector="R" yChannelSelector="G"/>
          </filter>
          <filter id="boje-glitch-b" x="-8%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency=".035 .055"
              numOctaves="2" seed="3" result="w"/>
            <feDisplacementMap in="SourceGraphic" in2="w" scale="6"
              xChannelSelector="R" yChannelSelector="G"/>
          </filter>
        </defs>
      </svg>

      <div className={styles.scene}>
        <div className={styles.logoWrap}>
          <div className={`${styles.circle} ${styles.circleA}`} aria-hidden />
          <div className={`${styles.circle} ${styles.circleB}`} aria-hidden />

          <div className={`${styles.line} ${styles.lineTop}`}    aria-hidden />
          <div className={`${styles.line} ${styles.lineBottom}`} aria-hidden />

          <div className={`${styles.bar} ${styles.barRed}`}  aria-hidden />
          <div className={`${styles.bar} ${styles.barBlue}`} aria-hidden />

          <Image
            src="/assets/bojedades-logo.svg"
            alt="BOJEDADES"
            width={766}
            height={122}
            className={styles.logo}
            priority
            unoptimized
          />

          <div className={styles.wipe} aria-hidden />
        </div>

        <p className={styles.subtitle}>la historia perdida de Durango</p>

        <div className={styles.progressTrack} role="progressbar" aria-label="Cargando">
          <div className={styles.progressFill} />
        </div>

        <p className={styles.loadingText}>
          cargando<LoadingDots />
        </p>

      </div>
    </div>
  );
}

function LoadingDots() {
  const [dots, setDots] = useState("");
  useEffect(() => {
    const t = setInterval(() =>
      setDots((d) => (d.length >= 3 ? "" : d + ".")), 380
    );
    return () => clearInterval(t);
  }, []);
  return (
    <span style={{ display: "inline-block", minWidth: "1.8ch", textAlign: "left" }}>
      {dots}
    </span>
  );
}

function CornerCross({ pos, color }: { pos: "tl" | "br"; color: string }) {
  const cls = pos === "tl" ? styles.cornerTl : styles.cornerBr;
  return (
    <svg
      className={`${styles.corner} ${cls}`}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
    >
      <rect x="17" y="2"  width="6"  height="2"  rx="1" fill={color} />
      <rect x="19" y="2"  width="2"  height="8"  rx="1" fill={color} />
      <rect x="12" y="10" width="16" height="28" rx="1" fill={color} />
      <rect x="15" y="16" width="10" height="10" rx="5" fill="#000"  />
    </svg>
  );
}

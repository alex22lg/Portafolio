"use client";
import { useEffect, useState } from "react";
import styles from "./WorldTransition.module.css";

interface Props {
  title?: string;
  accentColor?: string;
  onComplete: () => void;
}

export default function WorldTransition({
  title = "BOJEDADES",
  accentColor = "#FF0000",
  onComplete,
}: Props) {
  const [phase, setPhase] = useState<"in" | "hold" | "out">("in");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 160);
    const t2 = setTimeout(() => setPhase("out"),  560);
    const t3 = setTimeout(onComplete,              880);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div
      className={`${styles.overlay} ${phase === "out" ? styles.out : ""}`}
      aria-hidden
    >
      <div className={styles.scanlines} />

      {phase === "hold" && (
        <>
          <div className={styles.barRed}   style={{ background: accentColor }} />
          <div className={styles.barBlue} />
        </>
      )}

      <div
        className={styles.title}
        style={{ color: accentColor, textShadow: `0 0 30px ${accentColor}55, 2px 0 0 #0000FF, -2px 0 0 ${accentColor}` }}
      >
        {title}
      </div>

      <div className={styles.sub}>accediendo al universo</div>

      <div
        className={`${styles.progress} ${phase !== "in" ? styles.progressFull : ""}`}
        style={{ background: accentColor, boxShadow: `0 0 10px ${accentColor}` }}
      />
    </div>
  );
}

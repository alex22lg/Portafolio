"use client";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { artist, projects } from "@/content";
import WorldTransition from "@/components/ui/WorldTransition";
import styles from "./WorldBanner.module.css";

export default function WorldBanner() {
  const worldIds = artist.featuredWorlds ?? [];
  const world = projects.find((p) => p.id === worldIds[0] && p.type === "world");
  const [transitioning, setTransitioning] = useState(false);
  const [hovered, setHovered] = useState(false);
  const router = useRouter();

  const enter = useCallback(() => setTransitioning(true), []);
  const onComplete = useCallback(() => {
    router.push(`/proyecto/${world?.id}`);
  }, [router, world?.id]);

  if (!world?.world) return null;

  const { colors, tagline, social } = world.world;
  const [bg, accent, secondary] = colors;
  const tiktokProfile = social?.find((s) => s.embed === "tiktok");

  return (
    <>
      <section
        className={`${styles.banner} ${hovered ? styles.bannerHovered : ""}`}
        style={{ "--accent": accent, "--secondary": secondary, "--bg": bg } as React.CSSProperties}
        onClick={enter}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`Universo narrativo: ${world.title}`}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            enter();
          }
        }}
      >
        <div className={styles.scanlines} aria-hidden />

        <div className={styles.circleA} aria-hidden />
        <div className={styles.circleB} aria-hidden />

        <div className={styles.inner}>
          <div className={styles.left}>
            <span className={styles.universeLabel}>universo narrativo</span>
            <h2 className={styles.title}>{world.title}</h2>
            <p className={styles.subtitle}>{world.description?.split(".")[0]}.</p>
            {tagline && (
              <blockquote className={styles.tagline}>
                &ldquo;{tagline}&rdquo;
              </blockquote>
            )}
          </div>

          <div className={styles.right}>
            {tiktokProfile && (
              <div className={styles.stats}>
                {tiktokProfile.followers && (
                  <div className={styles.stat}>
                    <span className={styles.statNum}>{tiktokProfile.followers}</span>
                    <span className={styles.statLabel}>TikTok</span>
                  </div>
                )}
                {tiktokProfile.likes && (
                  <div className={styles.stat}>
                    <span className={styles.statNum}>{tiktokProfile.likes}</span>
                    <span className={styles.statLabel}>likes</span>
                  </div>
                )}
              </div>
            )}
            <button
              className={styles.cta}
              onClick={(e) => { e.stopPropagation(); enter(); }}
              tabIndex={-1}
              aria-hidden
            >
              Explorar universo →
            </button>
          </div>
        </div>

        <div className={styles.bottomLine} aria-hidden />
      </section>

      {transitioning && (
        <WorldTransition
          title={world.title}
          accentColor={accent}
          onComplete={onComplete}
        />
      )}
    </>
  );
}

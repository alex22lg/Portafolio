"use client";
import { useEffect, useRef, useState } from "react";
import type { Project, WorldSocialProfile } from "@/types";
import styles from "./WorldRenderer.module.css";

function LogoB({ size = 72, color = "#FF0000" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 100 115" fill="none" aria-hidden>
      <rect x="42" y="0"  width="16" height="5"  rx="2" fill={color} />
      <rect x="47" y="0"  width="6"  height="16" rx="2" fill={color} />
      <path
        d="M12 20 L12 98 L56 98
           Q84 98 84 76 Q84 63 70 58
           Q82 53 82 39 Q82 20 56 20 Z
           M30 34 L54 34 Q66 34 66 42 Q66 50 54 50 L30 50 Z
           M30 64 L58 64 Q70 64 70 74 Q70 84 58 84 L30 84 Z"
        fill={color}
      />
      <path d="M34 38 L34 48 Q42 48 42 43 Q42 38 34 38 Z" fill="#000" />
      <path d="M34 68 L34 80 Q43 80 43 74 Q43 68 34 68 Z" fill="#000" />
    </svg>
  );
}

function TikTokEmbed({ profile }: { profile: WorldSocialProfile }) {
  const ref   = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setLoaded(true); io.disconnect(); } },
      { rootMargin: "200px" }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (!document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) {
      const s = document.createElement("script");
      s.src = "https://www.tiktok.com/embed.js";
      s.async = true;
      document.body.appendChild(s);
    }
  }, [loaded]);

  return (
    <div ref={ref} className={styles.tiktokWrap}>
      {loaded ? (
        <blockquote
          className="tiktok-embed"
          cite={profile.url}
          data-unique-id="bojedades"
          data-embed-from="embed_page"
          data-embed-type="creator"
          style={{ maxWidth: 780, minWidth: 288 }}
        >
          <section>
            <a target="_blank" rel="noopener noreferrer" href={`${profile.url}?refer=creator_embed`}>
              {profile.handle}
            </a>
          </section>
        </blockquote>
      ) : (
        <div className={styles.tiktokSkeleton}>
          <span>♪ cargando {profile.handle}…</span>
        </div>
      )}
    </div>
  );
}

function StatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div className={styles.statBadge}>
      <span className={styles.statNum}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

const PLATFORM_ICONS: Record<string, string> = {
  TikTok: "♪", Instagram: "◈", YouTube: "▶",
};

function SocialRow({ profile }: { profile: WorldSocialProfile }) {
  return (
    <a
      href={profile.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.socialRow}
    >
      <span className={styles.socialIcon}>{PLATFORM_ICONS[profile.platform] ?? "↗"}</span>
      <div className={styles.socialInfo}>
        <span className={styles.socialPlatform}>{profile.platform.toUpperCase()}</span>
        {profile.handle && <span className={styles.socialHandle}>{profile.handle}</span>}
      </div>
      {profile.followers && (
        <span className={styles.socialFollowers}>{profile.followers}</span>
      )}
    </a>
  );
}

export default function WorldRenderer({ project }: { project: Project }) {
  const world = project.world;
  if (!world) return null;

  const [bg, accent, secondary] = world.colors;
  const tiktok = world.social?.find((s) => s.embed === "tiktok");
  const others  = world.social?.filter((s) => s.embed !== "tiktok") ?? [];
  const themes  = world.theme.split("+").map((t) => t.trim());

  return (
    <div
      className={styles.world}
      style={{ "--accent": accent, "--secondary": secondary, "--bg": bg } as React.CSSProperties}
    >
      <div className={styles.scanlines} aria-hidden />

      <div className={styles.hero}>
        <div className={styles.heroTop}>
          <LogoB size={68} color={accent} />
          <span className={styles.universeBadge}>universo</span>
        </div>

        <h2 className={`${styles.glitchTitle} boje-glitch`} data-text={project.title}>
          {project.title}
        </h2>

        {project.description && project.description.trim() && (
          <p className={styles.heroSub}>
            {(() => {
              const first = project.description.split(".")[0].trim();
              return first ? `${first}.` : project.description;
            })()}
          </p>
        )}

        {world.tagline && (
          <blockquote className={styles.tagline}>&ldquo;{world.tagline}&rdquo;</blockquote>
        )}
      </div>

      {tiktok && (tiktok.followers || tiktok.likes) && (
        <div className={styles.statsRow}>
          {tiktok.followers && <StatBadge value={tiktok.followers} label="seguidores" />}
          {tiktok.likes      && <StatBadge value={tiktok.likes}      label="likes"      />}
        </div>
      )}

      {project.description && (
        <div className={styles.section}>
          <p className={styles.sectionLabel}>■ sobre el proyecto</p>
          {project.description.split("\n\n").filter(Boolean).map((p, i) => (
            <p key={i} className={styles.bodyText}>{p}</p>
          ))}
        </div>
      )}

      <div className={styles.section}>
        <p className={styles.sectionLabel}>■ universo</p>
        <div className={styles.chips}>
          {themes.map((t) => <span key={t} className={styles.chip}>{t}</span>)}
          <span className={styles.chipAccent}>{world.tone.split(",")[0].trim()}</span>
        </div>
      </div>

      {tiktok && (
        <div className={styles.section}>
          <p className={styles.sectionLabel}>♪ tiktok — {tiktok.handle}</p>
          <TikTokEmbed profile={tiktok} />
        </div>
      )}

      {others.length > 0 && (
        <div className={styles.section}>
          <p className={styles.sectionLabel}>■ redes del proyecto</p>
          <div className={styles.socialList}>
            {others.map((s) => <SocialRow key={s.id} profile={s} />)}
          </div>
        </div>
      )}

      {project.tags.length > 0 && (
        <div className={styles.section}>
          <div className={styles.chips}>
            {project.tags.map((t) => <span key={t} className={styles.tagPill}>{t}</span>)}
          </div>
        </div>
      )}

      <div className={styles.footer}>
        <span className={styles.authors}>Antonio Soriano × Alexander Ponce</span>
        <div className={styles.palette}>
          {world.colors.map((c, i) => <div key={i} className={styles.swatch} style={{ background: c }} />)}
        </div>
      </div>
    </div>
  );
}

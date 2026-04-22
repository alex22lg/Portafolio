import Image from "next/image";
import Link from "next/link";
import { artist, social, cv } from "@/content";
import styles from "./AboutSection.module.css";

const SOCIAL_ICONS: Record<string, string> = {
  instagram: "IG",
  youtube: "YT",
  vimeo: "VI",
  behance: "BE",
  tiktok: "TK",
  letterboxd: "LB",
  linkedin: "LI",
};

export default function AboutSection() {
  const activeSocials = Object.entries(social).filter(([, url]) => url);

  return (
    <section id="sobre" className={styles.section} aria-labelledby="sobre-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.label}>sobre el artista</span>
          <h2 id="sobre-heading">
            <span className="crayon-underline">{artist.name}</span>
          </h2>
          <p className={styles.title}>{artist.title}</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.imageWrapper}>
            {artist.profileImage ? (
              <Image
                src={artist.profileImage}
                alt={`Retrato de ${artist.name}`}
                width={420}
                height={520}
                className={styles.image}
                priority={false}
              />
            ) : (
              <div className={styles.imagePlaceholder} aria-hidden="true">
                <span>★</span>
                <p>foto del artista</p>
              </div>
            )}
            <span className={styles.tape} style={{ top: "-10px", left: "20px", transform: "rotate(-3deg)" }} aria-hidden="true" />
            <span className={styles.tape} style={{ bottom: "-8px", right: "24px", transform: "rotate(2deg)" }} aria-hidden="true" />
          </div>

          <div className={styles.text}>
            <p className={styles.bio}>{artist.bio}</p>
            <p className={styles.statement}>{artist.statement}</p>
            {artist.extendedBio && (
              <div className={styles.extended}>
                {artist.extendedBio.split("\n").filter(Boolean).map((p, i) => (
                  <p key={i}>{p.trim()}</p>
                ))}
              </div>
            )}

            {activeSocials.length > 0 && (
              <div className={styles.socials}>
                {activeSocials.map(([key, url]) => (
                  <a
                    key={key}
                    href={url as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                    aria-label={key}
                  >
                    {SOCIAL_ICONS[key] ?? key.slice(0, 2).toUpperCase()}
                  </a>
                ))}
              </div>
            )}

            {cv.enabled && (
              <a href={cv.url} download className={styles.cvLink}>
                ↓ {cv.label}
              </a>
            )}
          </div>
        </div>
      </div>

      <svg className={styles.divider} viewBox="0 0 1200 30" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,15 Q100,5 200,15 Q300,25 400,15 Q500,5 600,15 Q700,25 800,15 Q900,5 1000,15 Q1100,25 1200,15"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
      </svg>
    </section>
  );
}

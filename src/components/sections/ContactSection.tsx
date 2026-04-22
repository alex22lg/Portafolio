import { contact, social, artist } from "@/content";
import styles from "./ContactSection.module.css";

const SOCIAL_LABELS: Record<string, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  vimeo: "Vimeo",
  behance: "Behance",
  tiktok: "TikTok",
  letterboxd: "Letterboxd",
  linkedin: "LinkedIn",
};

export default function ContactSection() {
  const activeSocials = Object.entries(social).filter(([, url]) => url);

  return (
    <section id="contacto" className={styles.section} aria-labelledby="contacto-heading">
      <div className={styles.inner}>
        <div className={styles.col}>
          <span className={styles.label}>info general y contacto</span>
          <h2 id="contacto-heading">
            Hablemos<span style={{ color: "var(--crayon-red)" }}>.</span>
          </h2>
          <p className={styles.location}>{artist.location}</p>

          {contact.email && (
            <a href={`mailto:${contact.email}`} className={styles.email}>
              {contact.email}
            </a>
          )}
          {contact.phone && (
            <a href={`tel:${contact.phone}`} className={styles.phone}>
              {contact.phone}
            </a>
          )}
        </div>

        {activeSocials.length > 0 && (
          <div className={styles.col}>
            <span className={styles.label}>redes</span>
            <ul className={styles.socialList} aria-label="Redes sociales">
              {activeSocials.map(([key, url]) => (
                <li key={key}>
                  <a
                    href={url as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialItem}
                  >
                    <span className={styles.arrow}>→</span>
                    {SOCIAL_LABELS[key] ?? key}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className={styles.bigText} aria-hidden="true">
        {artist.shortName}
      </p>
    </section>
  );
}

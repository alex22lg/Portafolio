"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { navigation, site, cv } from "@/content";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} onClick={close}>
            <span className={styles.logoText}>{site.title}</span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Navegación principal">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${item.href === "/proyecto/bojedades" ? styles.navLinkWorld : ""}`}
              >
                {item.label}
              </Link>
            ))}
            {cv.enabled && (
              <a href={cv.url} download className={styles.cvBtn}>
                {cv.label}
              </a>
            )}
          </nav>

          <button
            className={styles.starBtn}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <svg
              viewBox="0 0 90 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.starSvg}
              aria-hidden="true"
            >
              <path
                d="M45 5
                   C46 5 50 20 58 24
                   C66 28 82 26 83 28
                   C84 30 73 42 72 50
                   C71 58 78 73 76 75
                   C74 77 60 70 52 72
                   C44 74 36 85 34 84
                   C32 83 34 68 30 62
                   C26 56 10 52 9 50
                   C8 48 22 40 24 33
                   C26 26 17 12 19 10
                   C21 8 35 18 42 16
                   C44 15 44 5 45 5Z"
                fill="#FFD600"
                stroke="#1C1208"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span className={`${styles.starLabel} ${open ? styles.starLabelOpen : ""}`}>
              {open ? "✕" : "menu"}
            </span>
          </button>
        </div>
      </header>

      <div
        className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`}
        onClick={close}
        aria-hidden="true"
      />

      <aside
        id="mobile-menu"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        aria-label="Menú de navegación"
        aria-hidden={!open}
      >
        <div className={styles.drawerMargin} aria-hidden="true" />

        <div className={styles.drawerStarTop} aria-hidden="true">
          <svg viewBox="0 0 80 80" fill="none">
            <path
              d="M40 6 C41 6 44 17 51 21 C58 25 72 23 73 25 C74 27 65 37 64 44 C63 51 69 64 67 66 C65 68 53 62 46 64 C39 66 33 76 31 75 C29 74 31 61 27 56 C23 51 9 47 8 45 C7 43 19 36 21 30 C23 24 15 11 17 9 C19 7 31 16 38 14 C40 13 39 6 40 6Z"
              fill="#FFD600" stroke="#1C1208" strokeWidth="2"
            />
          </svg>
          <span>inicio</span>
        </div>

        <div className={styles.drawerStarBottom} aria-hidden="true">
          <svg viewBox="0 0 70 70" fill="none">
            <path
              d="M35 5 C36 5 39 15 45 18 C51 21 63 19 64 21 C65 23 57 32 56 38 C55 44 60 56 58 58 C56 60 46 54 40 56 C34 58 29 67 27 66 C25 65 27 54 24 49 C21 44 8 41 7 39 C6 37 17 31 19 26 C21 21 14 10 16 8 C18 6 28 14 34 12 C36 11 34 5 35 5Z"
              fill="rgba(233,30,140,0.7)" stroke="#1C1208" strokeWidth="1.5"
            />
          </svg>
        </div>

        <nav className={styles.drawerNav} aria-label="Navegación móvil">
          <div className={styles.drawerSiteName}>{site.title}</div>

          {navigation.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.drawerLink} ${item.href === "/proyecto/bojedades" ? styles.drawerLinkWorld : ""}`}
              onClick={close}
              style={{ animationDelay: open ? `${0.05 + i * 0.06}s` : "0s" }}
            >
              {item.label}
            </Link>
          ))}

          {cv.enabled && (
            <a
              href={cv.url}
              download
              className={styles.drawerCv}
              onClick={close}
              style={{ animationDelay: open ? `${0.05 + navigation.length * 0.06}s` : "0s" }}
            >
              ↓ {cv.label}
            </a>
          )}
        </nav>

        <p className={styles.drawerBottom}>info general y contacto</p>
      </aside>
    </>
  );
}

"use client";
import { useState } from "react";
import Image from "next/image";
import type { Project, MixedAsset } from "@/types";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import styles from "./ProjectRenderer.module.css";
import WorldRenderer from "./WorldRenderer";

export default function ProjectRenderer({ project }: { project: Project }) {
  switch (project.type) {
    case "world":
      return <WorldRenderer project={project} />;
    case "video":
      return project.video ? <VideoRenderer config={project.video} /> : null;
    case "gallery":
      return project.gallery ? <GalleryRenderer items={project.gallery.items} /> : null;
    case "image":
      return project.image ? <SingleImageRenderer config={project.image} title={project.title} /> : null;
    case "document":
      return project.document ? <DocumentRenderer config={project.document} title={project.title} /> : null;
    case "mixed":
      return project.mixed ? <MixedRenderer assets={project.mixed.assets} /> : null;
    default:
      return null;
  }
}

function VideoRenderer({ config }: { config: NonNullable<Project["video"]> }) {
  const embedUrl = getEmbedUrl(config.provider, config.url);

  return (
    <div className={styles.videoWrapper}>
      {embedUrl ? (
        <iframe
          src={embedUrl}
          title="Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className={styles.iframe}
          loading="lazy"
        />
      ) : config.url ? (
        <video
          src={config.url}
          controls
          poster={config.poster}
          className={styles.videoEl}
          preload="metadata"
        />
      ) : null}
      {(config.duration || config.credits) && (
        <div className={styles.videoMeta}>
          {config.duration && <span>Duración: {config.duration}</span>}
          {config.credits && <span>{config.credits}</span>}
        </div>
      )}
    </div>
  );
}

function getEmbedUrl(provider: string, url: string): string | null {
  if (provider === "youtube") {
    const match = url.match(
      /(?:v=|youtu\.be\/|youtube\.com\/(?:shorts|embed|live)\/)([^&?/]+)/
    );
    return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
  }
  if (provider === "vimeo") {
    const match = url.match(/vimeo\.com\/(\d+)/);
    return match ? `https://player.vimeo.com/video/${match[1]}` : null;
  }
  return null;
}

function GalleryRenderer({ items }: { items: NonNullable<Project["gallery"]>["items"] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const slides = items.map((item) => ({
    src: item.src,
    title: item.title,
    description: item.caption,
  }));

  return (
    <>
      <div className={styles.galleryGrid}>
        {items.map((item, i) => (
          <button
            key={item.src}
            className={styles.galleryItem}
            onClick={() => { setIndex(i); setOpen(true); }}
            aria-label={`Abrir imagen: ${item.title ?? `Imagen ${i + 1}`}`}
          >
            <div className={styles.galleryThumb}>
              <Image
                src={item.src}
                alt={item.title ?? `Imagen ${i + 1}`}
                fill
                sizes="(max-width:640px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>
            {item.caption && (
              <p className={styles.galleryCaption}>{item.caption}</p>
            )}
          </button>
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={slides}
      />
    </>
  );
}

function SingleImageRenderer({
  config,
  title,
}: {
  config: NonNullable<Project["image"]>;
  title: string;
}) {
  return (
    <div className={styles.singleImage}>
      <div className={styles.singleImageWrap}>
        <Image
          src={config.src}
          alt={title}
          fill
          style={{ objectFit: "contain" }}
          sizes="(max-width:768px) 100vw, 80vw"
        />
      </div>
      {config.caption && (
        <p className={styles.imageCaption}>{config.caption}</p>
      )}
    </div>
  );
}

function DocumentRenderer({
  config,
  title,
}: {
  config: NonNullable<Project["document"]>;
  title: string;
}) {
  const [flipPage, setFlipPage] = useState(0);
  const hasFlipbook =
    config.flipbook?.enabled && config.flipbook.pages.length > 0;

  return (
    <div className={styles.docWrapper}>
      {hasFlipbook && config.flipbook ? (
        <FlipbookViewer pages={config.flipbook.pages} title={title} />
      ) : (
        <div className={styles.pdfPreview}>
          <span className={styles.pdfIcon} aria-hidden="true">📄</span>
          <p className={styles.pdfTitle}>{title}</p>
          <p className={styles.pdfHint}>Documento PDF</p>
        </div>
      )}

      {config.pdf.download && (
        <a
          href={config.pdf.url}
          download
          className={styles.downloadBtn}
          aria-label={`Descargar ${title}`}
        >
          ↓ Descargar PDF
        </a>
      )}
    </div>
  );
}

function FlipbookViewer({ pages, title }: { pages: string[]; title: string }) {
  const [page, setPage] = useState(0);

  return (
    <div className={styles.flipbook}>
      <div className={styles.flipPage}>
        <Image
          src={pages[page]}
          alt={`${title} — página ${page + 1}`}
          fill
          style={{ objectFit: "contain" }}
          sizes="(max-width:768px) 100vw, 70vw"
        />
      </div>
      <div className={styles.flipControls}>
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className={styles.flipBtn}
          aria-label="Página anterior"
        >
          ←
        </button>
        <span className={styles.flipCount}>
          {page + 1} / {pages.length}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(pages.length - 1, p + 1))}
          disabled={page === pages.length - 1}
          className={styles.flipBtn}
          aria-label="Página siguiente"
        >
          →
        </button>
      </div>
    </div>
  );
}

function MixedRenderer({ assets }: { assets: MixedAsset[] }) {
  return (
    <div className={styles.mixedWrapper}>
      {assets.map((asset, i) => {
        if (asset.type === "image") {
          return (
            <div key={i} className={styles.mixedBlock}>
              <div className={styles.mixedImage}>
                <Image
                  src={asset.src}
                  alt={asset.title ?? `Imagen ${i + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width:768px) 100vw, 60vw"
                />
              </div>
              {asset.caption && (
                <p className={styles.mixedCaption}>{asset.caption}</p>
              )}
            </div>
          );
        }

        if (asset.type === "gallery") {
          return (
            <div key={i} className={styles.mixedBlock}>
              <GalleryRenderer items={asset.items} />
            </div>
          );
        }

        if (asset.type === "video") {
          return (
            <div key={i} className={styles.mixedBlock}>
              <VideoRenderer
                config={{
                  provider: asset.provider,
                  url: asset.url,
                  poster: asset.poster,
                }}
              />
            </div>
          );
        }

        if (asset.type === "pdf") {
          return (
            <div key={i} className={styles.mixedBlock}>
              <div className={styles.pdfPreview}>
                <span className={styles.pdfIcon} aria-hidden="true">📄</span>
                <p className={styles.pdfTitle}>{asset.title ?? "Documento"}</p>
              </div>
              {asset.download && (
                <a href={asset.url} download className={styles.downloadBtn}>
                  ↓ Descargar PDF
                </a>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}

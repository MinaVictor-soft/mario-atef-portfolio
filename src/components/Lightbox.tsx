import { useEffect, useRef } from "react";
import type { ProjectImage } from "../types";
import { Artwork, RATIOS } from "./Artwork";
import { Icon } from "./ui";

interface Props {
  images: ProjectImage[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}

/** Full-size viewer so recruiters can inspect artwork details. */
export function Lightbox({ images, index, onIndex, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const image = images[index];
  const [ratioW, ratioH] = RATIOS[image.aspect].split(" / ").map(Number);
  const prev = () => onIndex((index - 1 + images.length) % images.length);
  const next = () => onIndex((index + 1) % images.length);

  useEffect(() => {
    closeRef.current?.focus();
    document.body.classList.add("no-scroll");
    return () => document.body.classList.remove("no-scroll");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Artwork viewer" onClick={onClose}>
      <div className="lightbox__bar mono" onClick={(e) => e.stopPropagation()}>
        <span>
          {index + 1} / {images.length}
        </span>
        <button ref={closeRef} type="button" className="icon-btn icon-btn--light" onClick={onClose} aria-label="Close viewer">
          <Icon name="close" size={22} />
        </button>
      </div>
      <button type="button" className="lightbox__nav lightbox__nav--prev icon-btn icon-btn--light" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); prev(); }}>
        <Icon name="left" size={24} />
      </button>
      <figure className="lightbox__fig" onClick={(e) => e.stopPropagation()} style={{ "--ratio-w": ratioW / ratioH } as React.CSSProperties}>
        <Artwork image={image} eager />
        {image.caption && <figcaption className="mono">{image.caption}</figcaption>}
      </figure>
      <button type="button" className="lightbox__nav lightbox__nav--next icon-btn icon-btn--light" aria-label="Next image" onClick={(e) => { e.stopPropagation(); next(); }}>
        <Icon name="right" size={24} />
      </button>
    </div>
  );
}

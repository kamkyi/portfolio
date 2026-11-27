import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/env";

export function Reveal({ as: Tag = "div", className = "", children, ...props }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return undefined;
    }
    if (prefersReducedMotion() || typeof window.IntersectionObserver !== "function") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries, current) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            current.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={["reveal", isVisible ? "is-visible" : "", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </Tag>
  );
}

export function SectionHeader({ index, label, title, intro, id }) {
  return (
    <Reveal as="header" className="sec-head">
      <p className="sec-label">
        <span className="sec-num">{index}</span>
        <span>{label}</span>
        <span className="sec-rule" aria-hidden="true" />
      </p>
      <h2 className="sec-title" id={id}>
        {title}
      </h2>
      {intro ? <p className="sec-intro">{intro}</p> : null}
    </Reveal>
  );
}

/* 7×5 pixel "W" monogram. Shapes are drawn in currentColor so the mark
   follows the theme. */
const PIXELS = [
  [0, 0], [6, 0],
  [0, 1], [6, 1],
  [0, 2], [3, 2], [6, 2],
  [0, 3], [2, 3], [4, 3], [6, 3],
  [1, 4], [5, 4],
];

export function PixelMark({ className = "" }) {
  return (
    <svg className={`pixel-mark ${className}`.trim()} viewBox="-1 -1 9 7" aria-hidden="true" focusable="false">
      {PIXELS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
      ))}
    </svg>
  );
}

/* Retro window chrome used by the terminal, dashboard and ID card. */
export function WindowFrame({ title, meta, className = "", children, as: Tag = "div", ...props }) {
  return (
    <Tag className={`window ${className}`.trim()} {...props}>
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="window-title">{title}</span>
        {meta ? <span className="window-meta">{meta}</span> : <span className="window-meta" aria-hidden="true" />}
      </div>
      <div className="window-body">{children}</div>
    </Tag>
  );
}

export function ChipList({ items, label, className = "" }) {
  return (
    <ul className={`chips ${className}`.trim()} aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ExternalLink({ href, children, className = "", ...props }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

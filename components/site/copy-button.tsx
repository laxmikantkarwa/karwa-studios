"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Copies `text` to the clipboard and briefly swaps in a confirmation label. */
export default function CopyButton({
  text,
  children,
  copiedLabel = "COPIED!",
  className = "",
  copiedClassName = "",
  style,
  duration = 1800,
  ariaLabel,
}: {
  text: string;
  children: ReactNode;
  copiedLabel?: ReactNode;
  className?: string;
  copiedClassName?: string;
  style?: CSSProperties;
  duration?: number;
  ariaLabel?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); still show feedback.
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), duration);
  };

  return (
    <button
      aria-label={ariaLabel}
      className={`${className} ${copied ? copiedClassName : ""}`}
      onClick={copy}
      style={style}
      type="button"
    >
      <span aria-live="polite" className="contents">
        {copied ? copiedLabel : children}
      </span>
    </button>
  );
}

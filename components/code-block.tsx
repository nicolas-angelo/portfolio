"use client";

import localFont from "next/font/local";
import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";

const snippetFont = localFont({
  src: "../app/fonts/IoskeleyMono-Medium.woff2",
  variable: "--type-ioskeley-medium",
  weight: "500",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

export function CodeBlock(props: ComponentPropsWithoutRef<"pre">) {
  const block = useRef<HTMLPreElement>(null);
  const reset = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [feedback, setFeedback] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => () => {
    if (reset.current !== null) clearTimeout(reset.current);
  }, []);

  async function copyCode() {
    const code = block.current?.querySelector("code")?.textContent;
    if (code === undefined || code === null) return;

    try {
      await navigator.clipboard.writeText(code);
      setFeedback("copied");
    } catch {
      setFeedback("failed");
    }
    if (reset.current !== null) clearTimeout(reset.current);
    reset.current = setTimeout(() => setFeedback("idle"), 1600);
  }

  return (
    <div className={`project-code-block ${snippetFont.variable}`}>
      <pre tabIndex={0} {...props} ref={block} />
      <button
        type="button"
        aria-label="Copy code"
        title={feedback === "copied" ? "Copied!" : "Copy code"}
        onClick={copyCode}
        data-copied={feedback === "copied"}
        className="copy-code-button"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-[18px]"
        >
          {feedback === "copied" ? (
            <path d="m5 12 4 4L19 6" />
          ) : (
            <>
              <rect x="8" y="8" width="12" height="12" rx="2" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </>
          )}
        </svg>
      </button>
      <span role="status" className="sr-only">
        {feedback === "copied" && "Code copied to clipboard."}
        {feedback === "failed" && "Copy unavailable. Select the code to copy it manually."}
      </span>
    </div>
  );
}

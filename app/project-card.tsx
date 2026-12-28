"use client";

import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";

export function ProjectCard({ href, titleId, className = "", artPosition = "top", children }: {
  href: string;
  titleId: string;
  className?: string;
  artPosition?: "top" | "bottom";
  children: ReactNode;
}) {
  const link = useRef<HTMLAnchorElement>(null);

  function openFromText(event: MouseEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest("a")) return;

    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.containsNode(event.currentTarget, true)) return;

    if (event.metaKey || event.ctrlKey) {
      window.open(href, "_blank", "noopener");
      return;
    }

    link.current?.click();
  }

  return (
    <article
      className={`satin project-card-surface group relative isolate flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[20px] ${className}`}
      data-art-position={artPosition}
      onClick={openFromText}
    >
      <Link
        ref={link}
        href={href}
        aria-labelledby={titleId}
        draggable={false}
        className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline-offset-[-4px]"
      />
      {children}
    </article>
  );
}

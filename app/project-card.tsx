"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

export function ProjectCard({ href, titleId, className = "", children }: {
  href: string;
  titleId: string;
  className?: string;
  children: ReactNode;
}) {
  const link = useRef<HTMLAnchorElement>(null);

  function openFromText(event: MouseEvent<HTMLElement>) {
    if (event.target === link.current) return;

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
      className={`satin group relative isolate flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[20px] ${className}`}
      onClick={openFromText}
    >
      <a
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

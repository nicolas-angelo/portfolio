import { GitHubDark } from "@ridemountainpig/svgl-react";
import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { CodeBlock } from "./components/code-block";
import {
  AiSdkM2mMockup,
  AiSdkToolAuthMockup,
  ComparisonTable,
  DeployPipelineMockup,
  EmergentScenarioMockup,
  Http402FlowMockup,
  IdentityRecordMockup,
  ObjectiveDecisionMockup,
  SignalWakeMockup,
  WakeOnDemandMockup,
} from "./components/projects/ziome-diagrams";

function parseGitHubLink(href?: string): { prNumber?: string } | null {
  if (!href) return null;
  try {
    const url = new URL(href);
    if (url.hostname !== "github.com" && url.hostname !== "www.github.com") {
      return null;
    }
    const prMatch = url.pathname.match(/^\/[^/]+\/[^/]+\/pull\/(\d+)(?:\/.*)?$/);
    return { prNumber: prMatch?.[1] };
  } catch {
    return null;
  }
}

function isExternalLink(href?: string): boolean {
  if (!href) return false;
  return /^https?:\/\//i.test(href);
}

function ExternalLinkIcon() {
  return (
    <span className="whitespace-nowrap" aria-hidden="true">
      <span className="select-none">{"\u2060"}</span>
      <svg
        viewBox="0 0 12 12"
        aria-hidden="true"
        className="ml-1 inline-block size-3 translate-y-[-0.03em] align-middle"
      >
        <rect
          width="12"
          height="12"
          rx="3"
          className="fill-indigo-300/20 transition-colors group-hover:fill-indigo-300/32"
        />
        <path
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="m3.75 8.25 4.5-4.5m0 0h-3.5m3.5 0v3.5"
        />
      </svg>
    </span>
  );
}

function ProseLink({ href, children, target, rel, className, ...props }: ComponentPropsWithoutRef<"a">) {
  const gh = parseGitHubLink(href);
  if (gh) {
    return (
      <a
        href={href}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        className={className}
        {...props}
      >
        <span className="mr-1 inline-block size-[0.9em] align-[-0.12em]" aria-hidden="true">
          <GitHubDark />
        </span>
        {gh.prNumber ? `#${gh.prNumber}` : children}
      </a>
    );
  }

  if (isExternalLink(href)) {
    return (
      <a
        href={href}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        className={className ? `group ${className}` : "group"}
        {...props}
      >
        {children}
        <ExternalLinkIcon />
      </a>
    );
  }

  return <a href={href} target={target} rel={rel} className={className} {...props}>{children}</a>;
}

function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className="flex items-start gap-3 rounded-2xl border border-indigo-300/20 bg-indigo-400/[0.06] px-5 py-4 text-sm leading-relaxed text-neutral-300 sm:text-[15px] [&_p]:m-0">
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mt-0.5 size-4 shrink-0 text-indigo-300"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="8" />
        <path d="M10 9v4.5" />
        <circle cx="10" cy="6.25" r="0.6" fill="currentColor" stroke="none" />
      </svg>
      <div className="min-w-0 flex-1">{children}</div>
    </aside>
  );
}

function ProjectSection({ id, label, title, children }: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-white/10 pt-7 pb-4 sm:pt-9">
      <header className="mb-4">
        <p className="font-mono text-xs tracking-[0.1em] text-indigo-300 uppercase">{label}</p>
        <h2 id={id} className="project-section-heading">{title}</h2>
      </header>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

const components = {
  Callout,
  ProjectSection,
  AiSdkToolAuthMockup,
  AiSdkM2mMockup,
  ComparisonTable,
  DeployPipelineMockup,
  WakeOnDemandMockup,
  SignalWakeMockup,
  ObjectiveDecisionMockup,
  Http402FlowMockup,
  IdentityRecordMockup,
  EmergentScenarioMockup,
  a: ProseLink,
  pre: CodeBlock,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}

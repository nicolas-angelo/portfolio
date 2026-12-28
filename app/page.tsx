import { GitHubDark, Gmail, XDark } from "@ridemountainpig/svgl-react";
import Image from "next/image";
import { ExternalLinkIcon } from "../components/external-link-icon";
import { Navbar } from "./navbar";
import { ProjectArtwork } from "./project-artwork";
import { ProjectCard } from "./project-card";

const projects = [
  {
    name: "Agent Commerce",
    category: "Ziome",
    description: "Smart wallets and payment adapters for agents to settle HTTP 402 requests and transact with peers using fiat and USDC.",
    slug: "agent-payments",
    art: "agent-payments",
    logo: { src: "/images/zonos-emblem.svg", width: 9, height: 18 },
  },
  {
    name: "Agent Identity",
    category: "Ziome",
    description: "An ERC-8004 onchain identity system giving agents portable, verifiable credentials backed by an open registry and public subgraph.",
    slug: "verifiable-identity",
    art: "verifiable-identity",
    logo: { src: "/images/zonos-emblem.svg", width: 9, height: 18 },
  },
  {
    name: "Decide AI",
    category: "Author / Creator",
    description: "A TypeScript library for using typed AI judgments in application logic, from validation to control flow.",
    slug: "decide",
    href: "https://github.com/nicolas-angelo/decide",
    art: "decide",
    logo: { src: "/icons/decide.svg", width: 17, height: 17 },
  },
  {
    name: "EVE Agents x Clerk",
    category: "Author / Creator",
    description: "An open-source starter and shadcn registry for securing Eve agents with Clerk, covering multi-agent auth and RBAC tool approvals.",
    slug: "eve-agents",
    art: "eve",
    logo: { src: "/icons/clerk.svg", width: 17, height: 17 },
  },
  {
    name: "Vercel AI SDK x Clerk",
    category: "Author / Creator",
    description: "A six-part auth reference for Vercel AI SDK v7, from tool-level permissions to secure multi-agent orchestration.",
    slug: "vercel-ai-sdk",
    art: "ai-sdk",
    logo: { src: "/icons/clerk.svg", width: 17, height: 17 },
  },
  {
    name: "Clerk CLI",
    category: "Contributor",
    description: "Clerk’s official CLI for initializing, configuring, and managing auth workflows from the terminal, launched at Stripe Sessions 2026.",
    slug: "clerk-cli",
    art: "clerk",
    logo: { src: "/icons/clerk.svg", width: 17, height: 17 },
  },
] as const;

const projectBentoSpans = [
  "sm:col-span-6 lg:col-span-4",
  "sm:col-span-6 lg:col-span-4",
  "sm:col-span-12 lg:col-span-4",
  "sm:col-span-6 lg:col-span-4",
  "sm:col-span-6 lg:col-span-4",
  "sm:col-span-12 lg:col-span-4",
] as const;

const experience = [
  {
    company: "Ziome",
    role: "Founding Engineer",
    period: "Jul 2026 — Present",
    current: true,
    logo: { src: "/images/zonos-emblem.svg", width: 9, height: 18 },
  },
  {
    company: "Clerk",
    role: "Customer Zero, Engineer",
    period: "Nov 2025 — Jul 2026",
    current: false,
    logo: { src: "/icons/clerk.svg", width: 17, height: 17 },
  },
  {
    company: "Longest Tail",
    role: "Founding Engineer, Applied AI",
    period: "Mar 2023 — Nov 2025",
    current: false,
  },
  {
    company: "Memberstack (YC S20)",
    role: "Community Engineer",
    period: "Nov 2021 — Mar 2023",
    current: false,
    logo: { src: "/images/memberstack-mark.svg", width: 20, height: 16 },
  },
  {
    company: "FZN Trading",
    role: "Head of Product",
    period: "Jul 2019 — Jan 2022",
    current: false,
    logo: { src: "/images/fzn-emblem.svg", width: 21, height: 15 },
  },
] as const;

const publications = [
  {
    title: "Going to production with Clerk Deploy",
    published: "2026-05-29",
    dateLabel: "May 29, 2026",
    href: "https://clerk.com/blog/clerk-deploy",
  },
  {
    title: "Clerk Init: The fastest way to start a new project",
    published: "2026-05-11",
    dateLabel: "May 11, 2026",
    href: "https://clerk.com/blog/clerk-init",
  },
  {
    title: "Introducing Clerk CLI",
    published: "2026-04-22",
    dateLabel: "Apr 22, 2026",
    href: "https://clerk.com/blog/introducing-clerk-cli",
  },
  {
    title: "Add API Key support to your SaaS in minutes",
    published: "2026-02-27",
    dateLabel: "Feb 27, 2026",
    href: "https://clerk.com/blog/add-api-key-support-to-your-saas-with-clerk",
  },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-full" aria-hidden="true">
      <rect width="24" height="24" rx="6.5" fill="#0A66C2" />
      <path
        fill="#ffffff"
        transform="translate(1 0.9) scale(0.92)"
        d="M7.5 18H5V10h2.5v8ZM6.25 8.95a1.45 1.45 0 1 1 0-2.9 1.45 1.45 0 0 1 0 2.9ZM19 18h-2.5v-4.15c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21V18H11V10h2.4v1.09h.03c.33-.63 1.15-1.3 2.37-1.3 2.53 0 3 1.67 3 3.84V18Z"
      />
    </svg>
  );
}

const profiles = [
  { name: "GitHub", handle: "@nicolas-angelo", href: "https://github.com/nicolas-angelo", icon: GitHubDark },
  { name: "LinkedIn", handle: "nicolasangeloscott", href: "https://www.linkedin.com/in/nicolasangeloscott", icon: LinkedInIcon },
  { name: "X", handle: "@_nicolasangelo", href: "https://x.com/_nicolasangelo", icon: XDark },
  { name: "Email", handle: "nic.angelo.x@gmail.com", href: "mailto:nic.angelo.x@gmail.com", icon: Gmail },
];

function ProjectFallbackMark() {
  return <span className="project-fallback-mark" aria-hidden="true"><i /><i /><i /><i /></span>;
}

export default function Home() {
  return (
    <>
      <a href="#content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="content">
        <section id="top" aria-labelledby="name" className="hero relative isolate overflow-hidden">
          <div className="hero-art" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <div className="container-width relative flex min-h-dvh flex-col items-start justify-center pt-24 pb-20">
            <h1 id="name" className="text-[clamp(4rem,11.5vw,10rem)] leading-[0.83] font-medium tracking-[-0.09em]">
              Nicolas<br />A<span className="relative inline-block">ngel<span className="hero-swash" aria-hidden="true">l</span></span>o<span className="text-neutral-500">.</span>
            </h1>
            <p className="mt-12 max-w-xl text-xl leading-snug font-medium tracking-[-0.02em] text-pretty text-neutral-100 sm:mt-16 sm:text-2xl">
              Eight years building products and devtools that verify identity, move money, and act on context at scale.
            </p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-pretty text-muted sm:text-lg">
              Currently introducing AI agents to capitalism. Prev. Customer Zero at Clerk.
            </p>
            <a className="satin hero-cta mt-8 inline-flex items-center rounded-full px-5 py-3 text-sm font-medium hover:text-white" href="#projects">
              Explore projects
            </a>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="section section-raised">
          <div className="container-width">
            <div className="mx-auto max-w-xl text-center">
              <h2 id="projects-title" className="section-title">Artifacts</h2>
              <p className="mt-3 text-base leading-relaxed text-balance text-muted sm:text-lg">
                Mostly things I built from zero, plus a couple I helped get out the door.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-12">
              {projects.map((project, index) => {
                const isCompact = index >= 3;
                const copyFirst = project.slug === "agent-payments" || project.slug === "decide" || project.slug === "vercel-ai-sdk";
                const copyBlock = (
                  <div
                    className={`p-6 ${
                      copyFirst
                        ? isCompact
                          ? "sm:order-1 sm:px-6 sm:pt-6 sm:pb-1"
                          : "sm:order-1 sm:px-7 sm:pt-7 sm:pb-1"
                        : isCompact
                          ? "sm:px-6 sm:pt-1 sm:pb-6"
                          : "sm:px-7 sm:pt-1 sm:pb-7"
                    }`}
                  >
                    <div className="relative z-20 min-w-0 cursor-text select-text">
                      <p className="mb-2 font-mono text-[10px] tracking-widest text-indigo-300 uppercase">
                        {project.category}
                      </p>
                      <h3
                        id={`project-${project.slug}`}
                        className={`flex items-center gap-2.5 font-medium tracking-[-0.045em] ${
                          isCompact ? "text-[1.4rem] leading-tight" : "text-[1.75rem]"
                        }`}
                      >
                        <span className="project-title-mark">
                          {"logo" in project ? <Image {...project.logo} alt="" /> : <ProjectFallbackMark />}
                        </span>
                        <span className="truncate">{project.name}</span>
                      </h3>
                      <p className="project-description">{project.description}</p>
                    </div>
                  </div>
                );

                return (
                  <ProjectCard
                    key={project.slug}
                    href={"href" in project ? project.href : `/projects/${project.slug}`}
                    titleId={`project-${project.slug}`}
                    className={projectBentoSpans[index] ?? "sm:col-span-6 lg:col-span-4"}
                    artPosition={copyFirst ? "bottom" : "top"}
                  >
                    <div className={copyFirst ? "flex flex-1 flex-col sm:order-2" : "flex flex-1 flex-col"}>
                      <ProjectArtwork art={project.art} />
                    </div>
                    {copyBlock}
                  </ProjectCard>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="section">
          <div className="container-width grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 id="about-title" className="section-title">Lore</h2>
              <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted md:text-lg [&_strong]:font-semibold [&_strong]:text-neutral-100">
                <p>I’m a <strong>self-taught engineer</strong> with roots in product. Starting there taught me to care as much about adoption as I do architecture.</p>
                <p><strong>Zero to one</strong> is still my favorite stage. I like turning ambiguity into something real.</p>
                <p>Across eight years, my work has centered on <strong>context, identity, and money</strong>. I’ve built market intelligence tools for traders, self-learning agents that improve SEO, and auth and billing devtools at Memberstack and <strong>Clerk</strong>.</p>
                <p>At <strong>Ziome</strong>, I’m giving those same capabilities to <strong>agents</strong> to see what <strong>emergent economies and self-governing networks</strong> they create.</p>
              </div>
            </div>
            <div className="about-portrait-stage grid place-items-center py-3">
              <svg className="pointer-events-none absolute size-0" aria-hidden="true">
                <defs>
                  <filter id="portrait-indigo" colorInterpolationFilters="sRGB">
                    <feColorMatrix
                      in="SourceGraphic"
                      type="matrix"
                      values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -4 0 4 0 -0.75"
                      result="blueOutline"
                    />
                    <feFlood className="[flood-color:var(--color-indigo-300)]" />
                    <feComposite in2="blueOutline" operator="in" />
                    <feComposite in2="SourceGraphic" operator="atop" />
                  </filter>
                </defs>
              </svg>
              <Image
                src="/images/avatar-peace.png"
                alt="Illustration of Nicolas Angelo floating and flashing a peace sign"
                width={1520}
                height={2704}
                sizes="(max-width: 767px) min(52vw, 190px), 230px"
                className="about-portrait h-auto w-[min(52vw,190px)] md:w-[230px]"
              />
            </div>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="section">
          <div className="container-width section-columns">
            <h2 id="experience-title" className="section-title">Chronology</h2>
            <ol className="relative space-y-7 before:absolute before:top-5 before:bottom-5 before:left-5 before:w-px before:bg-white/10">
              {experience.map((item) => (
                <li key={item.company} className="relative flex items-center gap-4">
                  <span
                    className={`project-title-mark relative z-10 !size-10 !rounded-[10px] ${
                      item.current ? "ring-1 ring-indigo-300/60 shadow-[0_0_16px_rgba(165,180,252,0.35)]" : ""
                    }`}
                  >
                    {"logo" in item ? <Image {...item.logo} alt="" className="scale-115" /> : <ProjectFallbackMark />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-y-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-4">
                      <h3 className="text-lg font-medium tracking-tight text-neutral-100">
                        {item.role} <span className="text-muted">· {item.company}</span>
                      </h3>
                      <time className="shrink-0 font-mono text-xs text-muted">{item.period}</time>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="publications" aria-labelledby="publications-title" className="section section-raised">
          <div className="container-width section-columns">
            <h2 id="publications-title" className="section-title">Transmissions</h2>
            <ul className="space-y-6">
              {publications.map((publication) => (
                <li key={publication.href}>
                  <a href={publication.href} className="group flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-medium leading-snug group-hover:text-indigo-300">{publication.title}</h3>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs">
                        <time dateTime={publication.published} className="text-muted">{publication.dateLabel}</time>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-linear-to-b from-neutral-700 via-neutral-800 to-neutral-950 py-0.5 pr-2 pl-0.5 text-neutral-200 shadow-[inset_0_1px_0_#ffffff12] transition-colors group-hover:border-white/25 group-focus-visible:border-white/25">
                          <span className="grid size-4 place-items-center rounded-full bg-white/8" aria-hidden="true">
                            <Image src="/icons/clerk.svg" alt="" width={11} height={11} />
                          </span>
                          clerk.com
                        </span>
                      </div>
                    </div>
                    <ExternalLinkIcon className="mt-1 size-4 shrink-0 text-muted transition-colors group-hover:text-accent group-focus-visible:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer id="contact" className="border-t border-white/10">
        <div className="container-width py-7">
          <nav aria-label="Contact" className="mx-auto grid w-fit grid-cols-4 gap-2.5 sm:gap-3">
            {profiles.map(({ icon: Icon, name, handle, href }) => (
              <a
                key={name}
                href={href}
                aria-label={`${name} ${handle}`}
                className="satin footer-icon-tile grid size-10 place-items-center overflow-hidden rounded-xl sm:size-14"
              >
                <span className="relative block size-4 -translate-y-1 sm:size-6" aria-hidden="true">
                  <Icon />
                  <span className="footer-icon-reflection pointer-events-none absolute top-full left-0 block size-full">
                    <span className="block size-full -scale-y-100"><Icon /></span>
                  </span>
                </span>
              </a>
            ))}
          </nav>
          <p className="mt-7 text-center font-mono text-xs text-muted">© {new Date().getFullYear()} Nicolas Angelo</p>
        </div>
      </footer>
    </>
  );
}

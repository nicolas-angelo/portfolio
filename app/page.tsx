import { GitHubDark, Gmail, Google, LinkedIn, XDark } from "@ridemountainpig/svgl-react";
import Image from "next/image";
import { HeroLine } from "./hero-line";
import { Navbar } from "./navbar";
import { ProjectCard } from "./project-card";

const projects = [
  {
    name: "Ziome",
    category: "Founder",
    description: "Building an open-source network to explore emergent AI systems. Early access is opening for developers to build and deploy sovereign agents.",
    href: "https://ziome.dev",
    art: "ziome",
    logo: { src: "/images/zonos-emblem.svg", width: 9, height: 18 },
  },
  {
    name: "EVE Agents x Clerk",
    category: "Project Owner & Creator",
    description: "Built an open-source starter for securing Eve agents with Clerk, including service-to-service auth and tool permissions.",
    href: "https://github.com/clerk/eve-agents",
    art: "eve",
    logo: { src: "/icons/clerk.svg", width: 17, height: 17 },
  },
  {
    name: "Clerk CLI",
    category: "Contributor, Customer Zero",
    description: "Helped build, test and ship Clerk CLI. Also helped coordinate GTM efforts and demos for its launch at Stripe Sessions 2026.",
    href: "https://github.com/clerk/cli",
    art: "clerk",
    logo: { src: "/icons/clerk.svg", width: 17, height: 17 },
  },
  { name: "Longest Tail AI", art: "longest-tail" },
  {
    name: "Memberstack 2.0",
    category: "Community Engineer",
    description: "Helped ship Memberstack 2.0, maintain its developer SDKs, and create open-source resources and technical guides.",
    href: "https://www.memberstack.com/api",
    art: "memberstack",
    logo: { src: "/images/memberstack-mark.svg", width: 20, height: 16 },
  },
  {
    name: "FZN Trading",
    category: "Head of Product",
    description: "Helped manage development at FZN (formerly Sang Lucci Trading), launch Tradespace in Puerto Rico, and prototype trading intelligence tools.",
    href: "https://fzntrading.com/",
    art: "fzn",
    logo: { src: "/images/fzn-emblem.svg", width: 21, height: 15 },
  },
] as const;

const capabilities = [
  {
    title: "Core Stack",
    tools: ["JavaScript", "TypeScript", "Python", "Zig", "Node.js", "Bun", "React", "Next.js", "Hono"],
  },
  {
    title: "UI & Prototyping",
    tools: ["Tailwind CSS", "shadcn/ui", "v0"],
  },
  {
    title: "Data & Storage",
    tools: ["PostgreSQL", "SQLite", "MongoDB", "Vectorization"],
  },
  {
    title: "Applied AI & Agent Systems",
    tools: [
      "Harness Engineering",
      "Model Context Protocol (MCP)",
      "EVE Agents",
      "AI SDK",
      "Claude Agent SDK",
      "OpenAI Agents SDK",
      "Skills & Plugins",
      "Durable Runtimes",
      "Agent Orchestration",
      "Eval-Driven Development (EDD)",
    ],
  },
  {
    title: "Agent Identity & Commerce",
    tools: ["Verifiable Identity", "Agent Auth", "Agentic Commerce"],
  },
  {
    title: "Web3 & Smart Contracts",
    tools: [
      "Web3",
      "Solidity",
      "The Graph (Subgraphs)",
      "Smart Accounts",
      "Agent Wallets",
      "x402 Payments",
      "Stablecoin Settlement",
      "ERC-8004 (Trustless Agents)",
    ],
  },
];

const publications = [
  {
    title: "Going to production with Clerk Deploy",
    published: "2026-05-29",
    dateLabel: "May 29, 2026",
    description: "Configure a production Clerk instance from your terminal with a guided command you can pick up where you left off.",
    href: "https://clerk.com/blog/clerk-deploy",
  },
  {
    title: "Clerk Init: The fastest way to start a new project",
    published: "2026-05-11",
    dateLabel: "May 11, 2026",
    description: "Scaffold an app with sign-in, sign-up, and protected routes using the Clerk CLI, then configure organizations and billing.",
    href: "https://clerk.com/blog/clerk-init",
  },
  {
    title: "Introducing Clerk CLI",
    published: "2026-04-22",
    dateLabel: "Apr 22, 2026",
    description: "A look at how developers and coding agents can set up authentication, manage Clerk instances, and call the API from the terminal.",
    href: "https://clerk.com/blog/introducing-clerk-cli",
  },
  {
    title: "Add API Key support to your SaaS in minutes",
    published: "2026-02-27",
    dateLabel: "Feb 27, 2026",
    description: "A walkthrough of adding API keys to a SaaS app with Clerk so customers can authenticate programmatic requests.",
    href: "https://clerk.com/blog/add-api-key-support-to-your-saas-with-clerk",
  },
];

const profiles = [
  { name: "GitHub", handle: "@nicolas-angelo", href: "https://github.com/nicolas-angelo", icon: GitHubDark },
  { name: "LinkedIn", handle: "nicolasangeloscott", href: "https://www.linkedin.com/in/nicolasangeloscott", icon: LinkedIn },
  { name: "X", handle: "@_nicolasangelo", href: "https://x.com/_nicolasangelo", icon: XDark },
  { name: "Email", handle: "nic.angelo.x@gmail.com", href: "mailto:nic.angelo.x@gmail.com", icon: Gmail },
];

function ProjectFallbackMark() {
  return <span className="project-fallback-mark" aria-hidden="true"><i /><i /><i /><i /></span>;
}

const clerkOutput = [
  ["corner", "clerk auth login"],
  ["diamond", "Checking session"],
  ["line", "Waiting for authentication"],
  ["diamond", "Completing authentication"],
  ["check", "Logged in as john@example.com"],
];

function ClerkTerminal() {
  return (
    <div className="clerk-terminal satin font-mono text-[clamp(10px,3.1cqw,14px)]">
      <div className="clerk-terminal-bar flex gap-1.5 px-4 py-3" aria-hidden="true">
        <i className="size-1.5 rounded-full bg-neutral-300/65" />
        <i className="size-1.5 rounded-full bg-neutral-400/50" />
        <i className="size-1.5 rounded-full bg-neutral-500/45" />
      </div>
      <div className="clerk-terminal-body px-3 pt-2.5 pb-4 sm:px-4">
        <div className="clerk-command flex items-center gap-2.5 rounded-lg px-2.5 py-1.5">
          <Image className="shrink-0" src="/images/clerk-emblem.svg" alt="" width={18} height={18} />
          <p className="font-semibold"><span className="mr-1 text-indigo-300">$</span> clerk init</p>
        </div>
        <div className="clerk-transcript mt-2 space-y-0.5 rounded-lg px-2.5 py-1.5">
          {clerkOutput.map(([mark, line]) => (
            <p key={line} data-output={mark} className="grid grid-cols-[1em_minmax(0,1fr)] gap-2">
              <span className="clerk-output-mark" data-mark={mark} aria-hidden="true" />
              <span className="min-w-0 break-words">{line}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function MemberstackPackages() {
  return (
    <div className="memberstack-orbit">
      <span className="memberstack-npm">
        <svg viewBox="0 30 128 68" fill="currentColor" aria-hidden="true">
          <path d="M2 38.5h124v43.71H64v7.29H36.44v-7.29H2Zm6.89 36.43h13.78V53.07h6.89v21.86h6.89V45.79H8.89Zm34.44-29.14v36.42h13.78v-7.28h13.78V45.79Zm13.78 7.29H64v14.56h-6.89Zm20.67-7.29v29.14h13.78V53.07h6.89v21.86h6.89V53.07h6.89v21.86h6.89V45.79Z" />
        </svg>
      </span>
      {["react", "dom", "admin"].map((name) => (
        <code key={name} className="memberstack-orbiter satin rounded-lg px-2.5 py-1.5 font-mono text-[clamp(8px,3cqw,11px)] text-neutral-200">
          @memberstack/<span className="text-indigo-300">{name}</span>
        </code>
      ))}
    </div>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-1 size-4 shrink-0 text-muted transition-colors group-hover:text-accent group-focus-visible:text-accent"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6M21 3l-9 9" />
      <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function ZiomeNetwork() {
  return (
    <div
      className="ziome-network"
      role="img"
      aria-label="An agent named Artemis comes online and broadcasts its goal of tracking coral recovery and its image analysis skill. Peers discover it."
    >
      <svg className="ziome-grid-traces" viewBox="0 0 360 204" fill="none" aria-hidden="true">
        <path className="ziome-grid-rail" d="M70 115H152Q166 115 166 101V65Q166 53 180 53H281 M70 115H152Q166 115 166 127V151Q166 163 180 163H281" />
        <path className="ziome-grid-detail" d="M70 108H151Q159 108 159 100V64Q159 46 180 46H281 M70 122H151Q159 122 159 128V151Q159 170 180 170H281" />
        <path className="ziome-grid-signal ziome-grid-signal-top" pathLength="100" d="M70 115H152Q166 115 166 101V65Q166 53 180 53H281" />
        <path className="ziome-grid-signal ziome-grid-signal-bottom" pathLength="100" d="M70 115H152Q166 115 166 127V151Q166 163 180 163H281" />
      </svg>
      <div className="ziome-grid-agent ziome-grid-new"><span /></div>
      <div className="ziome-grid-agent ziome-grid-peer ziome-grid-peer-top"><span /></div>
      <div className="ziome-grid-agent ziome-grid-peer ziome-grid-peer-bottom"><span /></div>
      <span className="ziome-grid-label ziome-grid-online">Online</span>
      <span className="ziome-grid-label ziome-grid-broadcast">Goals &amp; skills</span>
      <div className="ziome-grid-found">
        <div className="ziome-discovery-heading">
          <strong>Artemis</strong>
          <span>Discovered</span>
        </div>
        <div className="ziome-discovery-detail"><span>Goal</span> Track coral recovery</div>
        <div className="ziome-discovery-detail"><span>Skill</span> Image analysis</div>
      </div>
    </div>
  );
}

const probateTitle = "California Probate Timeline: What to Expect";
const probateQuery = "how long does probate take in California";

function IndexedArticle() {
  return (
    <div className="indexed-article">
      <div className="indexed-scene indexed-scene-writing">
        <div className="indexed-paper-stack">
          <div className="indexed-paper">
            <span className="indexed-writing">✦ AI writing</span>
            <p className="indexed-paper-title">{probateTitle}</p>
            <div className="indexed-paper-lines"><span /><span /><span /></div>
          </div>
        </div>
      </div>
      <div className="indexed-scene indexed-scene-publishing">
        <div className="indexed-publish">
          <p className="indexed-paper-title">{probateTitle}</p>
          <div className="indexed-progress"><span /></div>
          <div className="indexed-publish-state">
            <span>↑ Publishing</span>
            <span>✓ Published</span>
          </div>
        </div>
      </div>
      <div className="indexed-scene indexed-scene-searching">
        <div className="indexed-search">
          <Google className="size-4 shrink-0" />
          <span className="indexed-search-typing">{probateQuery}</span>
        </div>
        <div className="indexed-result">
          <span className="indexed-badge">✓ Indexed by Google</span>
          <p className="indexed-result-title">{probateTitle}</p>
          <div className="indexed-paper-lines"><span /><span /></div>
        </div>
      </div>
    </div>
  );
}

function LongestTailCard() {
  return (
    <article className="satin flex min-w-0 flex-col overflow-hidden rounded-[20px]">
      <div
        className="project-art"
        data-art="longest-tail"
        role="img"
        aria-label={`AI writes and publishes “${probateTitle}.” A Google search for “${probateQuery}” finds the indexed article.`}
      >
        <IndexedArticle />
      </div>
      <div className="flex flex-1 items-start justify-between gap-4 p-6 sm:p-7">
        <div>
          <p className="mb-3 font-mono text-[10px] tracking-widest text-indigo-300 uppercase">
            Founding Engineer
          </p>
          <h3 className="flex items-center gap-2.5 text-[1.75rem] font-medium tracking-[-0.045em]">
            <span className="project-title-mark"><ProjectFallbackMark /></span>
            Longest Tail AI
          </h3>
          <p className="project-description">
            Shipped LaFleur’s internal SEO product in under three months. Helped reach product milestones that led to multiple funding rounds.
          </p>
        </div>
        <a
          href="https://lafleur.marketing/"
          aria-label="Visit LaFleur’s website"
          className="group -m-2 inline-flex shrink-0 rounded-md p-2"
        >
          <ExternalLinkIcon />
        </a>
      </div>
    </article>
  );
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
            <p className="eyebrow mb-7">Software engineer <span className="mx-1 text-neutral-600">/</span> New York City</p>
            <h1 id="name" className="text-[clamp(4rem,11.5vw,10rem)] leading-[0.83] font-medium tracking-[-0.09em]">
              Nicolas<br />A<span className="relative inline-block">ngel<span className="hero-swash" aria-hidden="true">l</span></span>o<span className="text-neutral-500">.</span>
            </h1>
            <HeroLine />
            <p className="mt-3 max-w-lg text-base leading-relaxed text-pretty text-muted sm:text-lg">
              A self-taught software engineer who likes to build and experiment wherever problems get interesting, from applied AI to open-source and decentralization.
            </p>
            <a className="satin hero-cta mt-8 inline-flex items-center rounded-full px-5 py-3 text-sm font-medium hover:text-white" href="#projects">
              Explore projects
            </a>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="section">
          <div className="container-width">
            <h2 id="projects-title" className="section-title">Projects</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Things I’ve shipped, had a hand in making, or built just to see what would happen.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {projects.map((project) => project.art === "longest-tail" ? (
                <LongestTailCard key={project.name} />
              ) : (
                <ProjectCard key={project.name} href={project.href} titleId={`project-${project.art}`} className={project.art === "fzn" ? "sm:col-start-2" : undefined}>
                  <div className="project-art" data-art={project.art} aria-hidden={project.art !== "ziome" || undefined}>
                    {project.art === "ziome" ? (
                      <ZiomeNetwork />
                    ) : project.art === "clerk" ? (
                      <ClerkTerminal />
                    ) : project.art === "eve" ? (
                      <div className="flex items-center">
                        <div className="partner-tile -rotate-9">
                          <Image src="/images/eve-mark.svg" alt="" width={48} height={15} />
                        </div>
                        <div className="partner-tile relative z-10 mt-5 -ml-3 rotate-8">
                          <Image src={project.logo.src} alt="" width={36} height={36} />
                        </div>
                      </div>
                    ) : project.art === "memberstack" ? (
                      <MemberstackPackages />
                    ) : (
                      <div className="fzn-dashboard">
                        <Image
                          src="/images/fzn-dashboard.png"
                          alt=""
                          width={1438}
                          height={994}
                          sizes="(min-width: 1240px) 625px, (min-width: 640px) 52vw, 100vw"
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 p-6 sm:p-7">
                    <div className="relative z-20 cursor-text select-text">
                      <p className="mb-3 font-mono text-[10px] tracking-widest text-indigo-300 uppercase">
                        {project.category}
                      </p>
                      <h3 id={`project-${project.art}`} className="flex items-center gap-2.5 text-[1.75rem] font-medium tracking-[-0.045em]">
                        <span className="project-title-mark">
                          <Image {...project.logo} alt="" />
                        </span>
                        {project.name}
                      </h3>
                      <p className="project-description">{project.description}</p>
                    </div>
                    <ExternalLinkIcon />
                  </div>
                </ProjectCard>
              ))}
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-title" className="section">
          <div className="container-width grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 id="about-title" className="section-title">About</h2>
              <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted md:text-lg [&_strong]:font-semibold [&_strong]:text-neutral-100">
                <p>I’m a <strong>self-taught engineer, eight years in.</strong> Somewhere along the way, I picked up strong opinions about product. <strong>Zero to one</strong> is my favorite part. I like deciding what the v1 needs to prove, then getting it into someone’s hands fast enough to find out.</p>
                <p>Product leadership taught me what was worth building. I brought that instinct back to the code. Since then, I’ve shipped AI-native products as a <strong>founding engineer</strong>, built devtools in DevRel, and helped build and dogfood new products as <strong>Customer Zero at Clerk</strong>.</p>
                <p>These days I’m building <strong>infrastructure for independent agents at Ziome</strong>. Give them an identity, a wallet, and other agents to work with, and things get interesting fast. I’m eager to see what kinds of markets and rules they come up with when we’re out of the loop.</p>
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

        <section id="capabilities" aria-labelledby="capabilities-title" className="section">
          <div className="container-width">
            <h2 id="capabilities-title" className="section-title">Capabilities</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability) => (
                <article key={capability.title} className="satin flex flex-col rounded-[20px] p-6 sm:p-7">
                  <h3 className="text-xl font-medium tracking-tight">{capability.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${capability.title} skills`}>
                    {capability.tools.map((tool) => (
                      <li key={tool} className="max-w-full rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2.5 py-1 font-mono text-xs text-indigo-300">{tool}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="publications" aria-labelledby="publications-title" className="section">
          <div className="container-width section-columns">
            <h2 id="publications-title" className="section-title">Recent Publications</h2>
            <ul className="space-y-6">
              {publications.map((publication) => (
                <li key={publication.href}>
                  <a href={publication.href} className="group flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-medium leading-snug group-hover:text-indigo-300">{publication.title}</h3>
                      <time dateTime={publication.published} className="mt-1.5 block font-mono text-xs text-muted">
                        {publication.dateLabel}
                      </time>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{publication.description}</p>
                    </div>
                    <ExternalLinkIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="section contact">
          <div className="container-width section-columns">
            <div>
              <h2 id="contact-title" className="section-title">Contact</h2>
              <p className="mt-3 text-muted">Get in touch or follow my work.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {profiles.map(({ icon: Icon, ...profile }) => (
                <a key={profile.name} href={profile.href} className="satin group flex items-center justify-between gap-3 rounded-2xl p-5">
                  <span className="min-w-0">
                    <span className="block font-medium">{profile.name}</span>
                    <span className="mt-1 block font-mono text-xs wrap-anywhere text-muted">{profile.handle}</span>
                  </span>
                  <span className="size-5 shrink-0" aria-hidden="true"><Icon /></span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10">
        <div className="container-width flex flex-wrap items-center justify-between gap-4 py-7 font-mono text-xs text-muted">
          <span>© {new Date().getFullYear()} Nicolas Angelo</span>
          <a href="#top" className="hover:text-white">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}

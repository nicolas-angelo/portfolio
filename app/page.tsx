import Image from "next/image";
import { HeroLine } from "./hero-line";
import { Navbar } from "./navbar";
import { ProjectCard } from "./project-card";
import { ZiomeMockup } from "./ziome-mockup";

const projects = [
  {
    name: "Ziome",
    category: "Founding Engineer",
    description: "Built Ziome’s SDK, runtime, cloud, and CLI for proactive agents, plus Slack support and 400+ app integrations.",
    href: "https://github.com/zonos-ai/zonos",
    art: "ziome",
    logo: { src: "/images/zonos-emblem.svg", width: 9, height: 18 },
  },
  {
    name: "Clerk CLI",
    category: "Contributor, Customer Zero",
    description: "Helped develop and test Clerk CLI from concept through its launch at Stripe Sessions 2026.",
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
    category: "Product Development",
    description: "Helped manage development at FZN (formerly Sang Lucci Trading), launch Tradespace in Puerto Rico, and prototype trading intelligence tools.",
    href: "https://fzntrading.com/",
    art: "fzn",
    logo: { src: "/images/fzn-emblem.svg", width: 21, height: 15 },
  },
] as const;

const capabilities = [
  {
    title: "Frontend",
    description: "Product interfaces, design systems, and reusable components.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description: "APIs, integrations, and the services behind the interface.",
    tools: ["Node.js", "APIs", "Databases"],
  },
  {
    title: "AI tooling",
    description: "Tools and runtimes for agents that work across services.",
    tools: ["Agents", "Tool integrations", "Automation"],
  },
];

const publications = [
  {
    title: "Going to production with Clerk Deploy",
    description: "Configure a production Clerk instance from your terminal with a guided command you can pick up where you left off.",
    href: "https://clerk.com/blog/clerk-deploy",
  },
  {
    title: "Clerk Init: The fastest way to start a new project",
    description: "Scaffold an app with sign-in, sign-up, and protected routes using the Clerk CLI, then configure organizations and billing.",
    href: "https://clerk.com/blog/clerk-init",
  },
  {
    title: "Introducing Clerk CLI",
    description: "A look at how developers and coding agents can set up authentication, manage Clerk instances, and call the API from the terminal.",
    href: "https://clerk.com/blog/introducing-clerk-cli",
  },
  {
    title: "Add API Key support to your SaaS in minutes",
    description: "A walkthrough of adding API keys to a SaaS app with Clerk so customers can authenticate programmatic requests.",
    href: "https://clerk.com/blog/add-api-key-support-to-your-saas-with-clerk",
  },
];

const profiles = [
  { name: "GitHub", handle: "@nicolas-angelo", href: "https://github.com/nicolas-angelo" },
  { name: "X", handle: "@_nicolasangelo", href: "https://x.com/_nicolasangelo" },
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
      <div className="flex gap-1.5 border-b border-white/8 px-4 py-3 text-neutral-600">
        <i className="size-1.5 rounded-full bg-current" />
        <i className="size-1.5 rounded-full bg-current" />
        <i className="size-1.5 rounded-full bg-current" />
      </div>
      <div className="px-4 pt-3 pb-4">
        <p><span className="text-accent">$</span> clerk init</p>
        <Image className="my-3" src="/images/clerk-emblem.svg" alt="" width={28} height={28} />
        <div className="space-y-1">
          {clerkOutput.map(([mark, line]) => (
            <p key={line} className="grid grid-cols-[1em_minmax(0,1fr)] gap-2">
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

function LongestTailCard() {
  return (
    <article className="satin flex min-w-0 flex-col overflow-hidden rounded-[20px]">
      <div className="project-art" aria-hidden="true">
        <ProjectFallbackMark />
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
          <div className="container-width relative flex min-h-[min(680px,95svh)] flex-col items-start justify-center pt-24 pb-20">
            <p className="eyebrow mb-7">Software engineer <span className="mx-1 text-neutral-600">/</span> New York City</p>
            <h1 id="name" className="text-[clamp(4rem,11.5vw,10rem)] leading-[0.83] font-medium tracking-[-0.09em]">
              Nicolas<br />A<span className="relative inline-block">ngel<span className="hero-swash" aria-hidden="true">l</span></span>o<span className="text-neutral-500">.</span>
            </h1>
            <HeroLine />
            <p className="mt-3 max-w-lg text-base leading-relaxed text-pretty text-muted sm:text-lg">
              I prototype the hard parts, design the systems underneath, and care enough about the product to see what happens when real people use it.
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
                  <div className="project-art" data-art={project.art} aria-hidden="true">
                    {project.art === "ziome" ? (
                      <ZiomeMockup />
                    ) : project.art === "clerk" ? (
                      <ClerkTerminal />
                    ) : project.art === "memberstack" ? (
                      <MemberstackPackages />
                    ) : (
                      <div><ProjectFallbackMark /></div>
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
              <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-muted sm:text-xl">
                <p className="text-neutral-200">I’m a software engineer based in New York City.</p>
                <p>I work across the interface and the systems behind it. My recent projects span tools for frontend developers and infrastructure for proactive AI agents.</p>
              </div>
            </div>
            <div className="about-portrait-stage grid place-items-center py-3">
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
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {capabilities.map((capability) => (
                <article key={capability.title} className="satin flex flex-col rounded-[20px] p-6 sm:p-7">
                  <h3 className="text-xl font-medium tracking-tight">{capability.title}</h3>
                  <p className="mt-3 mb-6 text-sm leading-relaxed text-muted">{capability.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-2" aria-label={`${capability.title} skills`}>
                    {capability.tools.map((tool) => (
                      <li key={tool} className="rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2.5 py-1 font-mono text-xs text-indigo-300">{tool}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="publications" aria-labelledby="publications-title" className="section">
          <div className="container-width section-columns">
            <h2 id="publications-title" className="section-title">Publications</h2>
            <ul className="space-y-6">
              {publications.map((publication) => (
                <li key={publication.href}>
                  <a href={publication.href} className="group flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-medium leading-snug group-hover:text-indigo-300">{publication.title}</h3>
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
              {profiles.map((profile) => (
                <a key={profile.name} href={profile.href} className="satin group flex items-center justify-between gap-3 rounded-2xl p-5">
                  <span>
                    <span className="block font-medium">{profile.name}</span>
                    <span className="mt-1 block font-mono text-xs text-muted">{profile.handle}</span>
                  </span>
                  <ExternalLinkIcon />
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

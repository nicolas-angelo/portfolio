import { GitHubDark } from "@ridemountainpig/svgl-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLinkIcon } from "../../../../components/external-link-icon";
import {
  getAllProjectSubpageParams,
  getProjectSubpages,
  getProjectSubpageWriteup,
  getProjectWriteup,
} from "../../../../content/projects";
import { getOpenGraphImage } from "../../../../content/resource-previews";
import { Navbar } from "../../../navbar";

type ProjectSubpageProps = {
  params: Promise<{ slug: string; subslug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllProjectSubpageParams();
}

async function getSubpageData(slug: string, subslug: string) {
  const [parent, subpage, siblings] = await Promise.all([
    getProjectWriteup(slug),
    getProjectSubpageWriteup(slug, subslug),
    getProjectSubpages(slug),
  ]);
  if (!parent || !subpage) notFound();
  return { parent, subpage, siblings };
}

export async function generateMetadata({ params }: ProjectSubpageProps): Promise<Metadata> {
  const { slug, subslug } = await params;
  const { parent, subpage } = await getSubpageData(slug, subslug);
  const title = `${subpage.metadata.title} · ${parent.metadata.title} · Nicolas Angelo`;
  const { description } = subpage.metadata;
  const image = parent.metadata.socialImage ?? parent.metadata.featuredImage;
  const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || (deploymentHost && `https://${deploymentHost}`);
  const images = siteOrigin && image
    ? [{
        url: new URL(image.src, siteOrigin),
        alt: image.alt,
        width: image.width,
        height: image.height,
      }]
    : undefined;

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      images,
    },
  };
}

export default async function ProjectSubpage({ params }: ProjectSubpageProps) {
  const { slug, subslug } = await params;
  const { parent, subpage, siblings } = await getSubpageData(slug, subslug);
  const { Writeup, metadata } = subpage;
  const { website, websiteLabel, repo, repoLabel, resources } = metadata;

  const resourceLinks = await Promise.all(resources.map(async (resource) => ({
    ...resource,
    preview: await getOpenGraphImage(resource.href),
  })));

  const links = [
    { key: "website", href: website, label: websiteLabel ?? "View website" },
    { key: "repo", href: repo, label: repoLabel ?? "View on GitHub" },
  ].filter((link) => link.href);

  const currentIndex = siblings.findIndex((item) => item.subslug === subslug);
  const previous = currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null;

  return (
    <>
      <a href="#content" className="skip-link">Skip to content</a>
      <Navbar sectionPrefix="/" />
      <main id="content" className="project-article">
        <Link href={`/projects/${slug}`} className="project-back-link">
          <span aria-hidden="true">←</span> {parent.metadata.title}
        </Link>
        <article aria-labelledby="subpage-title">
          <header className="project-article-header">
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <p className="eyebrow text-indigo-300">
                {metadata.eyebrow ? `${parent.metadata.title} · ${metadata.eyebrow}` : parent.metadata.title}
              </p>
              {metadata.status && (
                <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-neutral-300 uppercase">
                  {metadata.status}
                </span>
              )}
            </div>
            <h1 id="subpage-title">{metadata.title}</h1>
            <p className="project-article-deck">{metadata.description}</p>
            {links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {links.map(({ key, href, label }) => {
                  const isGitHub = Boolean(href && /^https?:\/\/(?:www\.)?github\.com(?:\/|$)/i.test(href));
                  return (
                    <a key={key} className="satin hero-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium hover:text-white" href={href}>
                      {isGitHub && (
                        <span className="size-4 shrink-0" aria-hidden="true">
                          <GitHubDark />
                        </span>
                      )}
                      {label}
                      {!isGitHub && <span aria-hidden="true">↗</span>}
                    </a>
                  );
                })}
              </div>
            )}
          </header>
          <div className="project-prose">
            <Writeup />
          </div>
          {resourceLinks.length > 0 && (
            <section aria-labelledby="subpage-resources" className="mt-8 border-t border-white/10 pt-7 sm:pt-9">
              <h2 id="subpage-resources" className="text-[clamp(1.625rem,4vw,2.25rem)] font-medium tracking-[-0.04em]">
                Related resources
              </h2>
              <ul className="mt-3 divide-y divide-white/10">
                {resourceLinks.map(({ title, href, type, preview }) => (
                  <li key={href}>
                    <a href={href} className="group flex items-center gap-3 py-3.5 hover:text-indigo-200 focus-visible:text-indigo-200 sm:gap-4">
                      {preview && (
                        <Image
                          src={preview}
                          alt=""
                          width={72}
                          height={48}
                          unoptimized
                          className="h-12 w-[4.5rem] shrink-0 rounded-md border-2 border-neutral-500 bg-neutral-900 object-cover"
                        />
                      )}
                      <span className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="text-base font-medium">{title}</span>
                        {type && <span className="font-mono text-xs text-muted">{type}</span>}
                      </span>
                      <ExternalLinkIcon className="size-4 shrink-0 text-muted transition-colors group-hover:text-indigo-200 group-focus-visible:text-indigo-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
        {(previous || next) && (
          <nav aria-label={`${parent.metadata.title} series`} className="mt-10 grid gap-3 border-t border-white/10 pt-7 sm:grid-cols-2">
            {previous ? (
              <Link
                href={`/projects/${slug}/${previous.subslug}`}
                className="satin group flex flex-col rounded-2xl p-4 transition-colors hover:border-white/25"
              >
                <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">← Previous</span>
                <span className="mt-1 text-base font-medium text-neutral-100 group-hover:text-white">{previous.title}</span>
              </Link>
            ) : <div />}
            {next && (
              <Link
                href={`/projects/${slug}/${next.subslug}`}
                className="satin group flex flex-col rounded-2xl p-4 text-left transition-colors hover:border-white/25 sm:text-right"
              >
                <span className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">Next →</span>
                <span className="mt-1 text-base font-medium text-neutral-100 group-hover:text-white">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
        <footer className="mt-8 border-t border-white/10 pt-6">
          <Link href={`/projects/${slug}`} className="project-back-link">
            <span aria-hidden="true">←</span> Back to {parent.metadata.title}
          </Link>
        </footer>
      </main>
    </>
  );
}

import { GitHubDark } from "@ridemountainpig/svgl-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLinkIcon } from "../../../components/external-link-icon";
import { getProjectSlugs, getProjectSubpages, getProjectWriteup } from "../../../content/projects";
import { getOpenGraphImage } from "../../../content/resource-previews";
import { Navbar } from "../../navbar";
import { ProjectArtwork } from "../../project-artwork";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjectSlugs()).map((slug) => ({ slug }));
}

async function getWriteup(slug: string) {
  const writeup = await getProjectWriteup(slug);
  if (!writeup) notFound();
  return writeup;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { metadata } = await getWriteup(slug);
  const title = `${metadata.title} · Nicolas Angelo`;
  const { description } = metadata;
  const image = metadata.socialImage ?? metadata.featuredImage;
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

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const [{ Writeup, metadata }, subpages] = await Promise.all([
    getWriteup(slug),
    getProjectSubpages(slug),
  ]);
  const { featuredImage, featuredArtwork, website, websiteLabel, websiteVariant, repo, repoLabel, seriesLabel, seriesHeading, seriesIntro, resources } = metadata;
  const resourceLinks = await Promise.all(resources.map(async (resource) => ({
    ...resource,
    preview: await getOpenGraphImage(resource.href),
  })));
  const links = [
    { key: "website", href: website, label: websiteLabel ?? "View website", variant: websiteVariant },
    { key: "repo", href: repo, label: repoLabel ?? "View repository" },
  ].filter((link) => link.href);

  return (
    <>
      <a href="#content" className="skip-link">Skip to content</a>
      <Navbar sectionPrefix="/" />
      <main id="content" className="project-article">
        <Link href="/#projects" className="project-back-link">
          <span aria-hidden="true">←</span> All projects
        </Link>
        <article aria-labelledby="project-title">
          <header className="project-article-header">
            {metadata.role && <p className="eyebrow mb-3 text-indigo-300">{metadata.role}</p>}
            <h1 id="project-title">{metadata.title}</h1>
            <p className="project-article-deck">{metadata.description}</p>
            {links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {links.map(({ key, href, label, variant }) => {
                  const isAccent = variant === "accent";
                  const isGitHub = Boolean(href && /^https?:\/\/(?:www\.)?github\.com(?:\/|$)/i.test(href));
                  return (
                    <a
                      key={key}
                      className={`hero-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium ${
                        isAccent
                          ? "border border-indigo-400/40 bg-indigo-500 text-white transition-colors hover:bg-indigo-600"
                          : "satin hover:text-white"
                      }`}
                      href={href}
                    >
                      {!isAccent && isGitHub && (
                        <span className="size-4 shrink-0" aria-hidden="true">
                          <GitHubDark />
                        </span>
                      )}
                      {label}
                      {!isAccent && !isGitHub && <span aria-hidden="true">↗</span>}
                    </a>
                  );
                })}
              </div>
            )}
          </header>
          {(featuredImage || featuredArtwork) && (
            <figure className="project-featured-image">
              {featuredImage ? (
                <Image {...featuredImage} sizes="(min-width: 752px) 704px, calc(100vw - 48px)" preload />
              ) : featuredArtwork && (
                <ProjectArtwork art={featuredArtwork} />
              )}
            </figure>
          )}
          <div className="project-prose">
            <Writeup />
          </div>
          {subpages.length > 0 && (
            <section aria-labelledby="project-series" className="mt-8 border-t border-white/10 pt-7 sm:pt-9">
              <p className="font-mono text-xs tracking-[0.1em] text-indigo-300 uppercase">
                {seriesLabel ?? "Deep dives"}
              </p>
              <h2 id="project-series" className="mt-1.5 text-[clamp(1.625rem,4vw,2.25rem)] font-medium tracking-[-0.04em]">
                {seriesHeading ?? "Explore the architecture"}
              </h2>
              {seriesIntro && (
                <p className="mt-3 text-base leading-[1.8] text-neutral-300 sm:text-lg">
                  {seriesIntro}
                </p>
              )}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {subpages.map((subpage, index) => (
                  <Link
                    key={subpage.subslug}
                    href={`/projects/${slug}/${subpage.subslug}`}
                    className="satin group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-white/25 focus-visible:border-white/25"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[11px] tracking-[0.1em] text-indigo-300 uppercase">
                          <span className="text-muted">{String(index + 1).padStart(2, "0")}</span>
                          {subpage.eyebrow && (
                            <>
                              <span className="mx-1.5 text-white/25" aria-hidden="true">·</span>
                              {subpage.eyebrow}
                            </>
                          )}
                        </p>
                        {subpage.status && (
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-neutral-300 uppercase">
                            {subpage.status}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 text-lg font-medium tracking-tight text-neutral-100 group-hover:text-white">
                        {subpage.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {subpage.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 group-hover:text-indigo-200">
                      Read deep dive <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
          {resourceLinks.length > 0 && (
            <section aria-labelledby="project-resources" className="mt-8 border-t border-white/10 pt-7 sm:pt-9">
              <h2 id="project-resources" className="text-[clamp(1.625rem,4vw,2.25rem)] font-medium tracking-[-0.04em]">
                Shipped with this project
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
        <footer className="mt-12 border-t border-white/10 pt-6">
          <Link href="/#projects" className="project-back-link">
            <span aria-hidden="true">←</span> All projects
          </Link>
        </footer>
      </main>
    </>
  );
}

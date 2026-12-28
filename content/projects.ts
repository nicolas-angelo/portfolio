import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";
import { z } from "zod";
import { projectArtNames } from "../app/project-artwork";

const contentDirectory = path.join(process.cwd(), "content");
const projectFilename = /^[a-z0-9]+(?:-[a-z0-9]+)*\.mdx$/;
const link = z.url({ protocol: /^https?$/ });
const localImage = z.strictObject({
  src: z.string().regex(/^\/(?!\/)/, "Use a path relative to public, such as /images/project.webp"),
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

const resourceItem = z.strictObject({
  title: z.string().trim().min(1),
  href: link,
  type: z.string().trim().min(1).optional(),
});

const projectFrontmatter = z.strictObject({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  role: z.string().trim().min(1).optional(),
  website: link.optional(),
  websiteLabel: z.string().trim().min(1).optional(),
  websiteVariant: z.enum(["default", "accent"]).default("default"),
  repo: link.optional(),
  repoLabel: z.string().trim().min(1).optional(),
  featuredImage: localImage.optional(),
  socialImage: localImage.optional(),
  featuredArtwork: z.enum(projectArtNames).optional(),
  seriesLabel: z.string().trim().min(1).optional(),
  seriesHeading: z.string().trim().min(1).optional(),
  seriesIntro: z.string().trim().min(1).optional(),
  resources: z.array(resourceItem).default([]),
});

const projectSubpageFrontmatter = z.strictObject({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  eyebrow: z.string().trim().min(1).optional(),
  status: z.string().trim().min(1).optional(),
  order: z.number().int().positive(),
  website: link.optional(),
  websiteLabel: z.string().trim().min(1).optional(),
  repo: link.optional(),
  repoLabel: z.string().trim().min(1).optional(),
  resources: z.array(resourceItem).default([]),
});

export type ProjectSubpageSummary = z.infer<typeof projectSubpageFrontmatter> & {
  slug: string;
  subslug: string;
};

export async function getProjectSlugs() {
  const files = await readdir(contentDirectory, { withFileTypes: true });
  return files
    .filter((file) => file.isFile() && projectFilename.test(file.name))
    .map((file) => path.basename(file.name, ".mdx"))
    .sort();
}

export async function getProjectWriteup(slug: string) {
  if (!(await getProjectSlugs()).includes(slug)) return null;

  const { default: Writeup, frontmatter }: {
    default: ComponentType;
    frontmatter: unknown;
  } = await import(`./${slug}.mdx`);
  const result = projectFrontmatter.safeParse(frontmatter);

  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `${issue.path.join(".") || "front matter"}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid front matter in content/${slug}.mdx\n${issues}`);
  }

  return { Writeup, metadata: result.data };
}

export async function getProjectSubpageSlugs(slug: string): Promise<string[]> {
  if (!(await getProjectSlugs()).includes(slug)) return [];

  const subDir = path.join(contentDirectory, slug);
  try {
    const entries = await readdir(subDir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && projectFilename.test(entry.name))
      .map((entry) => path.basename(entry.name, ".mdx"))
      .sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function getAllProjectSubpageParams(): Promise<{ slug: string; subslug: string }[]> {
  const slugs = await getProjectSlugs();
  const pairs = await Promise.all(
    slugs.map(async (slug) => {
      const subslugs = await getProjectSubpageSlugs(slug);
      return subslugs.map((subslug) => ({ slug, subslug }));
    }),
  );
  return pairs.flat();
}

export async function getProjectSubpageWriteup(slug: string, subslug: string) {
  const validSubslugs = await getProjectSubpageSlugs(slug);
  if (!validSubslugs.includes(subslug)) return null;

  const { default: Writeup, frontmatter }: {
    default: ComponentType;
    frontmatter: unknown;
  } = await import(`./${slug}/${subslug}.mdx`);
  const result = projectSubpageFrontmatter.safeParse(frontmatter);

  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `${issue.path.join(".") || "front matter"}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid front matter in content/${slug}/${subslug}.mdx\n${issues}`);
  }

  return { Writeup, metadata: result.data };
}

export async function getProjectSubpages(slug: string): Promise<ProjectSubpageSummary[]> {
  const subslugs = await getProjectSubpageSlugs(slug);
  const pages = await Promise.all(
    subslugs.map(async (subslug) => {
      const writeup = await getProjectSubpageWriteup(slug, subslug);
      if (!writeup) return null;
      return {
        ...writeup.metadata,
        slug,
        subslug,
      };
    }),
  );

  return pages
    .filter((page): page is ProjectSubpageSummary => page !== null)
    .sort((a, b) => a.order - b.order);
}

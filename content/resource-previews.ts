import { Parser } from "htmlparser2";

const imageFields = ["og:image:secure_url", "og:image", "og:image:url", "twitter:image"];

// Resource URLs come from repository-authored MDX front matter.
export async function getOpenGraphImage(href: string) {
  try {
    const response = await fetch(href, {
      headers: { accept: "text/html" },
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) return;

    const images = new Map<string, string>();
    const parser = new Parser({
      onopentag(tag, attributes) {
        if (tag !== "meta") return;
        const field = (attributes.property ?? attributes.name)?.toLowerCase();
        const value = attributes.content?.trim();
        if (field && value && imageFields.includes(field) && !images.has(field)) {
          images.set(field, value);
        }
      },
    });
    parser.end(await response.text());

    const base = response.url || href;
    for (const field of imageFields) {
      const image = images.get(field);
      if (!image || !URL.canParse(image, base)) continue;

      const url = new URL(image, base);
      if (url.protocol === "https:" && !url.username && !url.password) return url.href;
    }
  } catch {
    // The resource link is still usable when its preview is unavailable.
  }
}

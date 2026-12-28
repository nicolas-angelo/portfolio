import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";

const codeHighlights = fileURLToPath(new URL("./content/rehype-code-highlights.mjs", import.meta.url));

const nextConfig: NextConfig = {};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-mdx-frontmatter"],
    rehypePlugins: [
      [codeHighlights, {
        theme: "nord",
        colorReplacements: {
          "#2e3440": "transparent",
          "#2e3440ff": "transparent",
          "#d8dee9": "#e5e5e5",
          "#d8dee9ff": "#e5e5e5",
          "#616e88": "#a3a3a3",
          "#ebcb8b": "#d4d4d4",
          "#81a1c1": "var(--color-indigo-300)",
          "#b48ead": "#e5e5e5",
          "#8fbcbb": "#a3a3a3",
          "#88c0d0": "#fafafa",
          "#bf616a": "#d4d4d4",
          "#a3be8c": "var(--code-string, #fafafa)",
          "#5e81ac": "#bfbfbf",
          "#eceff4": "#a3a3a3",
          "#d08770": "#d4d4d4",
        },
        langs: [],
        lazy: true,
        addLanguageClass: true,
        defaultLanguage: "text",
        fallbackLanguage: "text",
      }],
    ],
  },
});

export default withMDX(nextConfig);

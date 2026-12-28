declare module "*.mdx" {
  import type { ComponentType } from "react";

  export const frontmatter: unknown;
  export default ComponentType;
}

import rehypeShiki from "@shikijs/rehype";

const shellLanguages = new Set(["bash", "sh", "shell", "shellscript", "zsh"]);
const optionScopes = new Set(["constant.other.option", "constant.other.option.dash.shell"]);

const shellFlags = {
  name: "shell-flags",
  tokens(lines) {
    if (!shellLanguages.has(this.options.lang)) return;

    return lines.map((line) => line.flatMap((token) => {
      const isFlag = token.explanation?.some(({ scopes }) =>
        scopes.some(({ scopeName }) => optionScopes.has(scopeName)),
      );
      if (!isFlag) return [token];

      const flag = { ...token, color: "var(--color-indigo-300)" };
      const separator = token.content.indexOf("=");
      if (separator < 0) return [flag];

      return [
        { ...flag, content: token.content.slice(0, separator) },
        { ...token, content: token.content.slice(separator), offset: token.offset + separator },
      ];
    }));
  },
};

function parseHighlightedLines(meta) {
  const highlighted = new Set();
  const match = meta?.match(/\{([\d,\s-]+)\}/);
  if (!match) return highlighted;

  for (const part of match[1].split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const [start, end] = trimmed.split("-").map(Number);
    if (Number.isInteger(start) && Number.isInteger(end) && end >= start) {
      for (let n = start; n <= end; n += 1) highlighted.add(n);
    } else if (Number.isInteger(start)) {
      highlighted.add(start);
    }
  }
  return highlighted;
}

const lineHighlights = {
  name: "line-highlights",
  line(node, line) {
    const highlighted = parseHighlightedLines(this.options.meta?.__raw);
    if (highlighted.has(line)) {
      node.properties["data-highlighted"] = "true";
    }
  },
};

export default function rehypeCodeHighlights(options) {
  return rehypeShiki.call(this, {
    ...options,
    includeExplanation: "scopeName",
    transformers: [shellFlags, lineHighlights],
  });
}

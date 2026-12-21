// Helpers for rendering Strapi rich-text blocks stored in src/data/blogs.json

export type BlogBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "ul"; items: string[] };

const textOf = (block: any): string => block?.children?.map((c: any) => c.text ?? "").join("") ?? "";

// Turns raw blocks into renderable ones: drops empty paragraphs and groups "- item" lines into lists.
export function parseBlocks(content: any): BlogBlock[] {
  if (!content) return [];
  if (!Array.isArray(content)) return [{ kind: "p", text: String(content) }];

  const out: BlogBlock[] = [];
  for (const block of content) {
    if (block.type === "heading") {
      out.push({ kind: block.level === 3 ? "h3" : "h2", text: textOf(block) });
      continue;
    }
    if (block.type === "list") {
      const items = (block.children || []).map(textOf).filter(Boolean);
      if (items.length) out.push({ kind: "ul", items });
      continue;
    }
    const lines = textOf(block).split("\n").map((l: string) => l.trim()).filter(Boolean);
    for (const line of lines) {
      const bullet = line.match(/^[-•*]\s*(.+)$/);
      const prev = out[out.length - 1];
      if (bullet) {
        if (prev && prev.kind === "ul") prev.items.push(bullet[1]);
        else out.push({ kind: "ul", items: [bullet[1]] });
      } else {
        out.push({ kind: "p", text: line });
      }
    }
  }
  return out;
}

export function readingTime(content: any): number {
  const words = parseBlocks(content)
    .map((b) => (b.kind === "ul" ? b.items.join(" ") : b.text))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const formatDate = (d?: string | null, long = false) =>
  d
    ? new Date(d).toLocaleDateString("en-US", { month: long ? "long" : "short", day: "numeric", year: "numeric" })
    : "";

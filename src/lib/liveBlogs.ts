import type { BlogBlock, BlogPost } from "./blogs";

function getApiBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
}

export async function fetchLiveBlogs(): Promise<BlogPost[]> {
  const base = getApiBaseUrl();
  if (!base) return [];
  try {
    const res = await fetch(`${base}/api/blogs`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = (await res.json()) as { success?: boolean; data?: BlogPost[] };
    return json.success && Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function fetchLiveBlogBySlug(
  slug: string,
): Promise<BlogPost | null> {
  const base = getApiBaseUrl();
  if (!base) return null;
  try {
    const res = await fetch(`${base}/api/blogs/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { success?: boolean; data?: BlogPost };
    return json.success && json.data ? json.data : null;
  } catch {
    return null;
  }
}

export function countWords(html: string): number {
  return html
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineMd(text: string): string {
  let html = escapeHtml(text || "");
  html = html.replace(/\*\*\*(.*?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
  html = html.replace(
    /\[(.*?)\]\((.*?)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  );
  html = html.replace(/\n/g, "<br />");
  return html;
}

export function renderBlogBlocksToHtml(blocks: BlogBlock[]): string {
  if (!Array.isArray(blocks) || blocks.length === 0) return "";
  return blocks
    .map((block) => {
      switch (block.type) {
        case "heading": {
          const level =
            block.style === "h3" || block.style === "h4" ? block.style : "h2";
          return `<${level}>${inlineMd(block.text || "")}</${level}>`;
        }
        case "subheading":
          return `<h3>${inlineMd(block.text || "")}</h3>`;
        case "paragraph": {
          const pHtml = `<p>${inlineMd(block.text || "")}</p>`;
          if (block.layout && block.layout !== "none" && block.src) {
            const fig = `<figure class="blog-inline-figure"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || "")}" />${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ""}</figure>`;
            if (block.layout === "left-image") {
              return `<div class="blog-split-img">${fig}${pHtml}</div>`;
            }
            if (block.layout === "right-image") {
              return `<div class="blog-split-img blog-split-img-r">${pHtml}${fig}</div>`;
            }
            if (block.layout === "top-image") {
              return `${fig}${pHtml}`;
            }
            return `${pHtml}${fig}`;
          }
          return pHtml;
        }
        case "list": {
          const tag = block.style === "numbered" ? "ol" : "ul";
          const items = (block.items || [])
            .filter((x) => x && x.trim())
            .map((item) => `<li>${inlineMd(item)}</li>`)
            .join("");
          return items ? `<${tag}>${items}</${tag}>` : "";
        }
        case "callout": {
          const btn =
            block.buttonText && block.buttonLink
              ? `<p class="blog-callout-action"><a class="button button-primary blog-btn-sm" href="${escapeHtml(block.buttonLink)}">${escapeHtml(block.buttonText)}</a></p>`
              : "";
          return `<div class="blog-callout"><p>${inlineMd(block.text || "")}</p>${btn}</div>`;
        }
        case "image": {
          if (!block.src) return "";
          return `<figure class="blog-figure"><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt || "")}" />${block.caption ? `<figcaption>${escapeHtml(block.caption)}</figcaption>` : ""}</figure>`;
        }
        case "slideshow": {
          const imgs = (block.images || []).filter((i) => i.src);
          if (!imgs.length) return "";
          return `<div class="blog-slideshow">${imgs.map((img) => `<figure><img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || "")}" />${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ""}</figure>`).join("")}</div>`;
        }
        case "table": {
          const rows = block.tableData || [];
          if (!rows.length) return "";
          const head = rows[0]
            .map((c) => `<th>${inlineMd(c)}</th>`)
            .join("");
          const body = rows
            .slice(1)
            .map(
              (r) =>
                `<tr>${r.map((c) => `<td>${inlineMd(c)}</td>`).join("")}</tr>`,
            )
            .join("");
          return `<div class="blog-table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
        }
        case "divider":
          return `<hr class="blog-divider" />`;
        default:
          return "";
      }
    })
    .join("\n");
}

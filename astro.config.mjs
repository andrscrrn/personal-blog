// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

// SITE_URL overrides for previews; BASE_PATH only for project-pages hosting.
const site =
  process.env.SITE_URL?.trim().replace(/\/$/, "") || "https://andrescarreno.co";
const base = process.env.BASE_PATH || undefined;

export default defineConfig({
  site,
  base,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  // Astro's default ("jsx") drops the space between a text and an element on
  // the next line, such as a project title and its status pill.
  compressHTML: true,
  markdown: {
    // Astro's default processor (Sätteri) does not run rehype plugins.
    processor: unified({
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          { behavior: "wrap", properties: { className: ["anchor"] } },
        ],
      ],
    }),
  },
  integrations: [mdx()],
  build: {
    // The whole stylesheet is ~5 KB gzipped, so "critical CSS" is all of it:
    // inlining removes the only render-blocking request.
    inlineStylesheets: "always",
  },
  vite: {
    // Tailwind minifies its own output. A second pass by Vite would target only
    // the newest browsers and merge `text-decoration` with its thickness, which
    // Safari ignores before 26.2: post links would lose their line.
    build: { cssMinify: false },
    plugins: [tailwindcss({ optimize: { minify: true } })],
  },
});

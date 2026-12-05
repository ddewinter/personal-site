import Image from "@11ty/eleventy-img";
import { HtmlBasePlugin } from "@11ty/eleventy";

// Windows fix for the live preview (`npm start`): Eleventy 3.1.8 receives new-file paths with
// backslashes and fails to match them, so a newly added blog post wouldn't appear until a restart.
// This converts the path to forward slashes. Harmless elsewhere; skipped if Eleventy's internals change.
if (process.platform === "win32") {
  try {
    const url = new URL("./node_modules/@11ty/eleventy/src/FileSystemSearch.js", import.meta.url);
    const { default: FileSystemSearch } = await import(url);
    const modify = FileSystemSearch.prototype._modify;
    if (typeof modify === "function") {
      FileSystemSearch.prototype._modify = function (path, op) {
        return modify.call(this, String(path).replaceAll("\\", "/"), op);
      };
    }
  } catch {
    // Not fatal: restarting `npm start` also picks up new files.
  }
}

export default function (eleventyConfig) {
  // Rewrites links when the site lives in a sub-folder (e.g. GitHub Pages project sites)
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Static files copied as-is
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "assets/css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "assets/js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/files": "assets/files" });
  // Self-hosted Fraunces font (Latin subset only)
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2":
      "assets/fonts/fraunces-latin-wght-normal.woff2",
    "node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2":
      "assets/fonts/fraunces-latin-wght-italic.woff2",
  });
  // Images placed in blog posts: put them in src/blog/images/
  eleventyConfig.addPassthroughCopy({ "src/blog/images": "blog/images" });

  // Responsive, optimized image: {% image "src/assets/img/headshot.jpg", "Alt text", "(min-width: 48rem) 22rem, 70vw", "class" %}
  eleventyConfig.addShortcode("image", async function (src, alt, sizes = "100vw", cls = "", loading = "lazy") {
    const metadata = await Image(src, {
      widths: [320, 640, 960],
      formats: ["webp", "jpeg"],
      outputDir: "./_site/assets/img/",
      urlPath: "/assets/img/",
    });
    return Image.generateHTML(metadata, {
      alt,
      sizes,
      class: cls,
      loading,
      decoding: "async",
    });
  });

  // Social-share image URL (single 1200px JPEG)
  eleventyConfig.addShortcode("ogImage", async function (src) {
    const metadata = await Image(src, {
      widths: [1200],
      formats: ["jpeg"],
      outputDir: "./_site/assets/img/",
      urlPath: "/assets/img/",
    });
    return metadata.jpeg[0].url;
  });

  // Dates
  eleventyConfig.addFilter("readableDate", (date) =>
    new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));
  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  // Rough reading time
  eleventyConfig.addFilter("readingTime", (content = "") => {
    const words = content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return `${Math.max(1, Math.round(words / 230))} min read`;
  });

  // Posts, newest first
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/posts/*.md").sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addFilter("limit", (arr, n) => (arr || []).slice(0, n));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    // Blog posts are plain Markdown, so stray curly braces in a post can't break the build
    markdownTemplateEngine: false,
    pathPrefix: process.env.PATH_PREFIX || "/",
    htmlTemplateEngine: "njk",
  };
}

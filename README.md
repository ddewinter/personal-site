# David DeWinter: personal website

A small, fast static site: Home, About, Projects, Blog and Contact. Built with [Eleventy](https://www.11ty.dev/), so the finished site is plain HTML and CSS that any free host can serve.

## Preview it on your computer

One-time setup (already done on this machine):

```powershell
npm install
```

Start the preview, then open http://localhost:8080. It refreshes as you save files. Press `Ctrl+C` to stop.

```powershell
npm start
```

## Write a blog post

1. Make a copy of `src/blog/posts/hello-world.md` in the same folder and rename it, for example `src/blog/posts/my-first-post.md`. The file name becomes the address: `/blog/my-first-post/`. Use lowercase words and dashes.
2. Edit the details at the top, between the `---` lines:
   ```
   ---
   title: My first post
   date: 2026-12-05
   summary: One sentence that shows on the blog list.
   ---
   ```
3. Write the post underneath. It appears on the Blog page and on the home page (latest 3) automatically.
4. Delete `hello-world.md` once you have a real post.

New and edited posts show up in the running preview right away. If you **delete or rename** a post, stop the preview (`Ctrl+C`) and run `npm start` again so the old one disappears. The published site always builds fresh, so this only affects the preview.

### Markdown in 2 minutes

A `.md` (Markdown) file is a plain text file where a few symbols mean formatting:

| You type | You get |
| --- | --- |
| `## Heading` | A section heading (`###` for a smaller one) |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `- item` at the start of a line | A bulleted list |
| `1. item` | A numbered list |
| `[link text](https://example.com)` | A link |
| `> quote` | A pull quote |
| `![description](/blog/images/photo.jpg)` | A picture (put the file in `src/blog/images/`) |
| A blank line | A new paragraph |

Any text editor works: Notepad, VS Code, or Typora if you'd like to see the formatting as you type.

## Change your details

| What | Where |
| --- | --- |
| Email address (contact form, footer), name, tagline, social links | `src/_data/site.json` |
| Project cards (add `"link"` to show a "Learn more" link; `"featured": true` shows it on the home page) | `src/_data/projects.json` |
| About page story, experience, skills | `src/about.njk` |
| Home page text and stats | `src/index.njk` |
| Colors and fonts | top of `src/assets/css/site.css` |
| Headshot | replace `src/assets/img/headshot.jpg` |

Social links stay hidden until you fill in their `"url"`. Once you have a web address, put it in `"url"` in `site.json` (e.g. `"https://daviddewinter.com"`) so link previews work when the site is shared.

## How the contact form works

When a visitor clicks **Open in my email app**, their own email program opens with a new message to the address in `site.json`, the subject and message already filled in. Nothing is sent or stored by the site, and no outside service is needed. Visitors without an email app can copy the address shown on the page. Messages are capped at 1,500 characters, because some email apps cut off longer prefilled messages.

## Putting it online for free (later)

Nothing is published yet. The folder is a local git repository with no remote. Pick one host:

**Netlify or Cloudflare Pages** (simplest)
1. Create a free GitHub account and a new repository, then push this folder to it.
2. In Netlify (or Cloudflare Pages), choose "Import from GitHub" and pick the repository. Settings are read from `netlify.toml` (Cloudflare: build command `npm run build`, output folder `_site`).
3. Every time you push a new post, the site rebuilds itself.

**GitHub Pages**
1. Push this folder to a GitHub repository (naming it `yourusername.github.io` gives you the cleanest address).
2. In the repository: Settings → Pages → Source: **GitHub Actions**. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push to `main`.

Any of these can use your own domain name later.

Your resume PDF, original headshot and writing samples are listed in `.gitignore`, so they stay on your computer and are never uploaded.

## Folder map

```
src/
  _data/        site.json, projects.json: your details
  _includes/    page templates (base.njk, post.njk)
  blog/posts/   blog posts (.md)
  assets/       css, js, images
  index.njk, about.njk, projects.njk, contact.njk, 404.njk
_site/          built website (generated; don't edit)
```

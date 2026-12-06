# Akram Nsengiyumva — Personal Site

A single static page built with Next.js, TypeScript and Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
app/
  layout.tsx          Fonts and metadata
  page.tsx            The page: header, then one block per section
  globals.css         Colour tokens and base type
components/
  Portrait.tsx        Photo that crossfades to a childhood photo
content/
  site.ts             All copy: profile, links, sections
public/
  portrait/           now.jpg and then.jpg
  logos/              Organization logos for Experience
```

## Where to Edit

Everything on the page comes from `content/site.ts`.

- `profile` holds the name, quote, tagline, contact links and portrait paths. The tagline is also the site description in link previews. Contact links render as icons; `icon` is `"email"` or `"linkedin"`, and a new kind needs its SVG added to `LinkIcon` in `app/page.tsx`.
- `sections` is the list of sections in render order. A section with no entries and no body is not rendered, so `Experience` appears once it has its first entry.

To add a project, paper, post or role, add one entry to the right section:

```ts
{
  id: "snaplock",            // optional anchor, /#snaplock
  title: "SnapLock",
  href: "https://…",         // optional, makes the title a link
  description: "One or two sentences.",
  year: "2025",
}
```

An entry with an `organization` renders as a role, with its `logo` beside it:

```ts
{
  title: "Software Engineering Research Assistant",
  organization: "University of Miami Miller School of Medicine",
  logo: "/logos/university-of-miami.svg",
  description: "One sentence.",
  year: "2026–present",
}
```

To add a new kind of work, add a section: `{ title: "Research", entries: [...] }`.

### Portrait

`public/portrait/now.jpg` and `then.jpg` are 960×960 cutouts on `#e8e2da`, cropped so the eyes sit at the same height and spacing in both. Keep that alignment when replacing either one, or the crossfade will jump.

### Link preview image

`app/opengraph-image.png` and `app/twitter-image.png` are a 1200×630 screenshot of the top of the page. Retake them when the header changes.

## Deploy

```bash
npm run build
```

Deploy to Vercel, Netlify, or any Node.js host.

# SKILLS — Personal Site Operating Guide

Ground rules for anyone (human or agent) editing this repo. Read `README.md` for the file layout.

## Principle

The content is the site. It is one page of plain lists that should fit on roughly one laptop screen. Add work, not presentation.

## Content

- All copy lives in `content/site.ts`. Don't hardcode copy in components and don't add a second content source.
- One entry is a title, one or two sentences and a year. Roles in Experience also carry an organization and its logo. Say what the thing is, then the one result a reader could check. No role, impact or tech-stack fields.
- State only what is true today and what a linked page would confirm. Interests are written as interests, not as accomplishments.
- No adjectives about the work and no slogans. The one quote beside the contact icons is the only quote.
- Entries within a section are newest first.
- First person where a subject is needed. Digits for ages and years.

## Design

- Colours come from the tokens in `app/globals.css`: background `#f5f0eb`, foreground `#1a1a1a`, border `#d6d0c8`. The portrait frame uses `#e8e2da`.
- Playfair Display is for the name and section headings only. Section headings are semibold with a hairline rule beneath. Everything else is Geist at the body size.
- The page fills the window; there is no centred column. Sizes are in rem, and the root font size grows with the window above about 1470px (see `app/globals.css`), so use rem rather than px for anything new.
- Body text is full-contrast foreground. Use the `secondary` class for years; nothing on the page should fall below 4.5:1 contrast.
- The portrait is the only motion on the site: the crossfade, plus one peek at the childhood photo after load to show it responds. Don't add other animation, badges, pills, cards or a navigation bar.
- Icons are limited to the contact links, the portrait's swap badge and organization logos in Experience. Each contact link needs a `label`, which screen readers and the hover tooltip use.
- Don't add libraries for small things.

## Before shipping

- `npm run lint` and `npm run build` pass.
- Check the page at about 390px and 1470px wide.
- The old routes `/timeline`, `/about`, `/portfolio` and `/inspo` redirect to `/` in `next.config.ts`. Keep them.

export interface SiteLink {
  label: string;
  href: string;
}

export interface Entry {
  /** Anchor slug, e.g. /#snaplock. */
  id?: string;
  title: string;
  /** Makes the title a link. */
  href?: string;
  description: string;
  year?: string;
}

/** A section renders only when it has entries or a body. */
export interface Section {
  title: string;
  entries?: Entry[];
  /** Prose, for sections that are a short paragraph rather than a list. */
  body?: string;
}

export const profile = {
  name: "Akram Nsengiyumva",
  url: "https://akramns.com",
  tagline:
    "Computer engineering student building iOS apps, agents and computer-use agents.",
  links: [
    { label: "akram@yvsocial.com", href: "mailto:akram@yvsocial.com" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/akram-nsengiyumva-23520a213/",
    },
    { label: "X", href: "https://x.com/akramNse" },
  ] as SiteLink[],
  portrait: {
    now: "/portrait/now.jpg",
    then: "/portrait/then.jpg",
  },
};

/** Render order is the order here. Entries are newest first. */
export const sections: Section[] = [
  {
    title: "Experience",
    entries: [],
  },
  {
    title: "Projects",
    entries: [
      {
        id: "snaplock",
        title: "SnapLock",
        href: "https://apps.apple.com/us/app/snaplock-app-blocker/id6751025392",
        description:
          "iOS app blocker. Apps stay locked until you scan a chosen barcode.",
        year: "2025",
      },
      {
        id: "athens",
        title: "Athens",
        description:
          "Duolingo-style philosophy lessons for iOS. No longer on the App Store.",
        year: "2023",
      },
    ],
  },
  {
    title: "Other",
    entries: [
      {
        id: "vector",
        title: "Vector",
        description: "Prototype of an AI agent harness for family homes.",
        year: "2026",
      },
      {
        id: "common-helper",
        title: "Common Helper",
        href: "https://devpost.com/software/common-helper",
        description:
          "Converts international transcripts to U.S. academic equivalents using LLMs. Third-place prize at the University of Miami Horizon AI Hackathon.",
        year: "2025",
      },
    ],
  },
  {
    title: "Background",
    body: "Born in Botswana to refugees of the Rwandan genocide. Taught myself to program, started a marketing agency at 16 and signed Ethiopian Airlines Botswana as a client at 17.",
  },
];

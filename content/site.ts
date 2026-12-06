export interface SiteLink {
  /** Not shown; read by screen readers and shown as the hover tooltip. */
  label: string;
  href: string;
  icon: "email" | "linkedin";
}

export interface Entry {
  /** Anchor slug, e.g. /#snaplock. */
  id?: string;
  title: string;
  /** Makes the title a link. */
  href?: string;
  description: string;
  year?: string;
  /** Employer or lab. Entries with one render as roles, with the logo. */
  organization?: string;
  /** Path under /public, e.g. /logos/university-of-miami.svg. */
  logo?: string;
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
    "Software engineering student and researcher. I build iOS apps. Currently exploring computer-use agents.",
  quote: {
    text: "Take a simple idea, take it very seriously.",
    attribution: "C. Munger",
  },
  links: [
    {
      label: "Email akram@yvsocial.com",
      href: "mailto:akram@yvsocial.com",
      icon: "email",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/akram-nsengiyumva",
      icon: "linkedin",
    },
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
    entries: [
      {
        id: "miller-school",
        title: "Software Engineering Research Assistant",
        organization: "University of Miami Miller School of Medicine",
        logo: "/logos/university-of-miami.svg",
        description: "Developing XR/VR and AI tools to mitigate substance use.",
        year: "2026\u2013present",
      },
    ],
  },
  {
    title: "Projects",
    entries: [
      {
        id: "veya",
        title: "Veya",
        description:
          "AI security companion. First place at the University of Miami Business School AI Hackathon.",
        year: "2026",
      },
      {
        id: "snaplock",
        title: "SnapLock",
        href: "https://apps.apple.com/us/app/snaplock-app-blocker/id6751025392",
        description:
          "iOS app blocker. Apps stay locked until you scan a chosen barcode. 100+ paying users before I made it free.",
        year: "2025",
      },
      {
        id: "common-helper",
        title: "Common Helper",
        href: "https://devpost.com/software/common-helper",
        description:
          "Converts international transcripts to U.S. academic equivalents using LLMs. Third-place prize at the University of Miami Horizon AI Hackathon.",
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
        id: "yv-social",
        title: "YV Social",
        description:
          "Marketing agency in Botswana. Built websites and ran Meta ads for local businesses, including Ethiopian Airlines Botswana.",
        year: "2022\u20132023",
      },
    ],
  },
  {
    title: "Background",
    body: "Born in Botswana to refugees of the Rwandan genocide. Taught myself to program and started a marketing agency in high school before moving to the U.S. for college.",
  },
];

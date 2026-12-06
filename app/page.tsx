import Image from "next/image";
import Portrait from "@/components/Portrait";
import {
  profile,
  sections,
  type Entry,
  type SiteLink,
} from "@/content/site";

const linkClass =
  "underline decoration-foreground/30 underline-offset-[3px] hover:decoration-foreground";

function isExternal(href: string) {
  return href.startsWith("http");
}

function LinkIcon({ icon }: { icon: SiteLink["icon"] }) {
  if (icon === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-[1.375rem] stroke-current"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

/**
 * Each row is a subgrid of its section's list, so the year column is as wide
 * as the longest year in that section and the descriptions line up.
 */
function EntryRow({ entry }: { entry: Entry }) {
  return (
    <li
      id={entry.id}
      className="col-span-2 grid scroll-mt-8 grid-cols-subgrid sm:col-span-3"
    >
      <h3 className="font-medium">
        {entry.href ? (
          <a
            href={entry.href}
            className={linkClass}
            {...(isExternal(entry.href)
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {entry.title}
          </a>
        ) : (
          entry.title
        )}
      </h3>
      <p className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">
        {entry.description}
      </p>
      {entry.year ? (
        <p className="secondary whitespace-nowrap tabular-nums sm:text-right">
          {entry.year}
        </p>
      ) : null}
    </li>
  );
}

/** A role: logo tile, title, organization and dates, then the description. */
function RoleRow({ entry }: { entry: Entry }) {
  return (
    <li
      id={entry.id}
      className="grid scroll-mt-8 grid-cols-[auto_1fr] gap-x-4 sm:grid-cols-[auto_1fr_auto] lg:gap-x-5"
    >
      {entry.logo ? (
        <span className="row-span-4 flex size-12 items-center justify-center self-start rounded-md border border-border bg-[#fdfcf8] p-2 lg:size-14">
          <Image
            src={entry.logo}
            alt=""
            width={48}
            height={30}
            unoptimized
            className="h-auto w-full"
          />
        </span>
      ) : null}
      <h3 className="font-medium lg:text-[1.125rem]">{entry.title}</h3>
      <p className="secondary col-start-2">{entry.organization}</p>
      {entry.year ? (
        <p className="secondary col-start-2 whitespace-nowrap tabular-nums sm:col-start-3 sm:row-start-1 sm:text-right">
          {entry.year}
        </p>
      ) : null}
      <p className="col-start-2 mt-1.5">{entry.description}</p>
    </li>
  );
}

export default function Home() {
  const visible = sections.filter((s) => s.entries?.length || s.body);

  return (
    <main className="px-6 pb-10 pt-12 sm:px-10 lg:px-[6vw] lg:text-[1.0625rem]">
      {/* Portrait spans the three text rows. Rows stay auto-sized so there is
          no empty band between the about line and Experience. */}
      <header className="grid grid-cols-[1fr_auto] gap-x-6 sm:gap-x-10 lg:gap-x-14">
        <h1 className="self-center font-serif text-[1.75rem] leading-tight tracking-[-0.01em] sm:text-[2rem] lg:text-[2.75rem]">
          {profile.name}
        </h1>
        <div className="col-span-2 mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 sm:col-span-1">
          <p className="quiet font-serif text-[0.875rem] italic lg:text-[0.9375rem]">
            <q>{profile.quote}</q>
          </p>
          <ul className="flex items-center gap-x-3.5">
            {profile.links.map((link) => (
              <li key={link.href}>
                {/* Padding with an equal negative margin gives a 32px tap
                    target without moving the icon. */}
                <a
                  href={link.href}
                  aria-label={link.label}
                  title={link.label}
                  className="-m-1.5 block p-1.5 opacity-70 hover:opacity-100"
                  {...(isExternal(link.href)
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <LinkIcon icon={link.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="col-span-2 mt-5 sm:col-span-1 sm:mt-5">{profile.tagline}</p>
        <Portrait
          now={profile.portrait.now}
          then={profile.portrait.then}
          name={profile.name}
          className="col-start-2 row-start-1 row-end-4 w-[5.5rem] self-start sm:w-28 lg:w-40"
        />
      </header>

      {visible.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="border-b border-border pb-1.5 font-serif text-[1.25rem] font-semibold lg:text-[1.5rem]">
            {section.title}
          </h2>
          {section.entries?.some((entry) => entry.organization) ? (
            <ul className="mt-3 space-y-4">
              {section.entries.map((entry) => (
                <RoleRow key={entry.title} entry={entry} />
              ))}
            </ul>
          ) : section.entries?.length ? (
            <ul className="mt-3 grid grid-cols-[1fr_auto] gap-x-6 gap-y-4 sm:grid-cols-[8.5rem_1fr_auto] lg:grid-cols-[12rem_1fr_auto] lg:gap-x-8">
              {section.entries.map((entry) => (
                <EntryRow key={entry.title} entry={entry} />
              ))}
            </ul>
          ) : null}
          {section.body ? <p className="mt-3">{section.body}</p> : null}
        </section>
      ))}
    </main>
  );
}

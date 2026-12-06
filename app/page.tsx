import Portrait from "@/components/Portrait";
import { profile, sections, type Entry } from "@/content/site";

const linkClass =
  "underline decoration-foreground/30 underline-offset-[3px] hover:decoration-foreground";

function isExternal(href: string) {
  return href.startsWith("http");
}

function EntryRow({ entry }: { entry: Entry }) {
  return (
    <li
      id={entry.id}
      className="grid scroll-mt-8 grid-cols-[1fr_auto] gap-x-6 sm:grid-cols-[9rem_1fr_auto]"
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
        <p className="secondary tabular-nums sm:text-right">{entry.year}</p>
      ) : null}
    </li>
  );
}

export default function Home() {
  const visible = sections.filter((s) => s.entries?.length || s.body);

  return (
    <main className="mx-auto max-w-[44rem] px-6 pb-16 pt-12 sm:pt-20">
      {/* The last row is 1fr so the portrait's extra height lands below the
          tagline instead of stretching the gaps between name and links. */}
      <header className="grid grid-cols-[1fr_auto] gap-x-6 sm:grid-rows-[auto_auto_1fr] sm:gap-x-10">
        <h1 className="self-center font-serif text-[1.75rem] leading-tight tracking-[-0.01em] sm:text-[2rem]">
          {profile.name}
        </h1>
        <ul className="col-span-2 mt-4 flex flex-wrap gap-x-4 gap-y-1 sm:col-span-1 sm:mt-3">
          {profile.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={linkClass}
                {...(isExternal(link.href)
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="col-span-2 mt-4 sm:col-span-1">{profile.tagline}</p>
        <Portrait
          now={profile.portrait.now}
          then={profile.portrait.then}
          name={profile.name}
          className="col-start-2 row-start-1 w-[5.5rem] self-start sm:row-end-4 sm:w-36"
        />
      </header>

      {visible.map((section) => (
        <section key={section.title} className="mt-10 sm:mt-12">
          <h2 className="font-serif text-xl">{section.title}</h2>
          {section.entries?.length ? (
            <ul className="mt-3 space-y-3">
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

"use client";

import { useEffect, useState } from "react";
import { profile, techMarquee } from "@/data/profile";
import { copy } from "@/data/copy";
import { Marquee } from "@/components/ui/Marquee";
import { Signature } from "@/components/brand/Signature";
import { useYear } from "@/hooks/useYear";

function IstTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t || "--:--"}</span>;
}

export function Footer() {
  const year = useYear();
  return (
    <footer
      className="border-line relative border-t pt-6 pb-12 lg:pl-[60px]"
      aria-label="Site footer"
    >
      <Marquee
        items={techMarquee}
        className="font-display text-text/90 text-[clamp(2.5rem,7vw,7rem)] leading-none font-bold tracking-[-0.04em]"
      />
      <div className="text-muted mt-10 grid gap-10 px-[5vw] font-mono text-xs md:grid-cols-12 xl:pr-[calc(5vw+56px)]">
        <div className="md:col-span-5">
          <p className="text-text">{copy.footer.built}</p>
          <p className="mt-2">
            © {year} {profile.name}
          </p>
          <a
            href={profile.links.source}
            target="_blank"
            rel="noreferrer"
            className="text-primary mt-4 inline-block hover:underline"
          >
            {"</>"} view source
          </a>
          <a href="/hr" className="text-primary mt-4 ml-5 inline-block hover:underline">
            → recruiter brief (/hr)
          </a>
          <a href="/work-with-me" className="text-primary mt-4 ml-5 inline-block hover:underline">
            → hire me for a project
          </a>
        </div>
        <div className="md:col-span-3">
          <p className="t-label mb-3">local time</p>
          <p className="text-text">
            <IstTime /> {profile.timezoneLabel} · {profile.location}
          </p>
          <p className="t-label mt-6 mb-3">currently building</p>
          <p className="text-text">
            <span className="text-warn">●</span> {profile.currentlyBuilding}
          </p>
        </div>
        <div className="md:col-span-4">
          <p className="t-label mb-3">changelog</p>
          <ul className="space-y-1.5">
            {profile.changelog.map((c) => (
              <li key={c.version}>
                <span className="text-accent">{c.version}</span> — {c.note}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-line text-text mx-[5vw] mt-12 border-t pt-6 xl:mr-[calc(5vw+56px)]">
        <Signature current="dev" />
      </div>
    </footer>
  );
}

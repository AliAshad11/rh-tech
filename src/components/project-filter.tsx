"use client";

import { type ReactNode, useState } from "react";

type Filter = { key: string; label: string; count: number };
type Item = { slug: string; industry: string; card: ReactNode };

/** Every card is in the page from the start. The buttons only show and hide them. */
export function ProjectFilter({ filters, items, after }: { filters: Filter[]; items: Item[]; after: ReactNode }) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? items.length : items.filter((i) => i.industry === active).length;
  // The last card stretches to finish the row, whatever the filter shows.
  const wide = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][shown % 3];
  const medium = shown % 2 ? "sm:col-span-1" : "sm:col-span-2";
  return (
    <>
      <div role="group" aria-label="Filter projects by industry" className="mb-9 flex flex-wrap gap-2.5">
        {filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={active === f.key} onClick={() => setActive(f.key)} className="min-h-12 cursor-pointer rounded-btn border-2 border-navy bg-white px-4 text-[1.0625rem] font-semibold transition-colors hover:bg-ice aria-pressed:bg-navy aria-pressed:text-white sm:px-5">
            {f.label} <span className="font-normal opacity-80">{f.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown} projects shown</p>
      <ul className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => <li key={i.slug} hidden={active !== "all" && i.industry !== active} className="grid h-full [&[hidden]]:hidden">{i.card}</li>)}
        <li className={`grid ${medium} ${wide}`}>{after}</li>
      </ul>
    </>
  );
}

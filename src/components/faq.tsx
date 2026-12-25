import { PlusIcon } from "./icons";

export function Faq({ items, tone = "white" }: { items: { q: string; a: string }[]; tone?: "white" | "ice" }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => (
        <details key={f.q} name="faq" open={i === 0} className={`rounded-card px-6 sm:px-7 ${tone === "white" ? "bg-white" : "bg-ice"}`}>
          <summary className="flex items-center justify-between gap-5 py-5.5 font-head text-[clamp(1.05rem,1.4vw,1.25rem)]/snug font-medium tracking-tight">
            {f.q}<PlusIcon className="plus size-5 shrink-0 text-blue" />
          </summary>
          <p className="max-w-2xl pb-6.5 text-slate sm:pr-8">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

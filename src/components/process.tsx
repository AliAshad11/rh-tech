import type { Step } from "@/lib/services";

const stairs = ["bg-[#0B2B66] lg:min-h-64", "bg-[#0A3880] lg:min-h-78", "bg-[#08469C] lg:min-h-92", "bg-[#0453BA] lg:min-h-106", "bg-blue lg:min-h-120"];

/** The steps climb from left to right on wide screens and stack on phones. */
export function Stairs({ heading, text, steps }: { heading: string; text?: string; steps: Step[] }) {
  return (
    <section id="process" className="overflow-hidden bg-navy pt-[clamp(4.75rem,8vw,7.25rem)] text-white">
      <div className="wrap max-lg:pb-19">
        <div className="max-w-xl"><h2 className="h-section">{heading}</h2>{text ? <p className="mt-5 max-w-md text-frost">{text}</p> : null}</div>
        <ol className="mt-10 flex flex-col max-lg:gap-3 lg:-mt-8 lg:flex-row lg:items-end lg:gap-2">
          {steps.map((s, i) => (
            <li key={s.title} className={`flex-1 rounded-card p-6.5 lg:rounded-b-none lg:pb-9 ${stairs[i]}`}>
              <span aria-hidden="true" className="font-head text-[3.4rem]/none font-semibold tracking-tighter text-[#9FDCF8]">{i + 1}</span>
              <h3 className="mt-4 text-2xl tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[1.0625rem]/normal">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A plain numbered run of steps for pages that already have a dark section. */
export function StepList({ steps, className = "" }: { steps: Step[]; className?: string }) {
  return (
    <ol className={`flex flex-col ${className}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="relative grid grid-cols-[3.5rem_1fr] gap-x-5 pb-9 last:pb-0 not-last:before:absolute not-last:before:top-14 not-last:before:bottom-0 not-last:before:left-7 not-last:before:w-0.5 not-last:before:bg-line">
          <span aria-hidden="true" className="grid size-14 place-items-center rounded-btn bg-blue font-head text-xl font-semibold text-white">{i + 1}</span>
          <div className="pt-1.5"><h3 className="text-xl tracking-tight">{s.title}</h3><p className="mt-1.5 max-w-xl text-slate">{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}

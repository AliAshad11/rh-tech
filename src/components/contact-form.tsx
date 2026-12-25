"use client";

import { type SubmitEvent, startTransition, useActionState, useEffect, useRef, useState } from "react";
import { type FormState, sendEnquiry } from "@/app/contact/actions";
import { CheckIcon } from "./icons";

const initial: FormState = { status: "idle", message: "", errors: {}, values: { name: "", email: "", phone: "", service: "", message: "" } };
const field = "mt-1.5 block min-w-0 w-full min-h-13 rounded-field border-[1.5px] border-[#6F82A0] bg-white px-4 py-3 text-lg text-navy aria-invalid:border-[#B3261E] aria-invalid:bg-[#FFF6F5]";

export function ContactForm({ services, heading, description }: { services: { slug: string; name: string }[]; heading?: string; description?: string }) {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const [service, setService] = useState("");
  const [again, setAgain] = useState<FormState | null>(null);
  const started = useRef(0);
  const elapsed = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  // A quote button on a service page links here with ?service=…, so that service is chosen already.
  useEffect(() => {
    started.current = Date.now();
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted && services.some((s) => s.slug === wanted)) setService(wanted);
  }, [services]);

  // After sending, move focus to the first problem or to the thank-you message.
  useEffect(() => {
    if (state.status === "error") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (state.status === "success") done.current?.focus();
  }, [state]);

  if (state.status === "success" && again !== state) {
    return (
      <div ref={done} tabIndex={-1} role="status" className="flex min-h-96 flex-col items-start justify-center rounded-card bg-white p-8 text-navy outline-none sm:p-11">
        <span className="grid size-16 place-items-center rounded-full bg-blue text-white"><CheckIcon className="size-8" /></span>
        <h2 className="mt-7 text-3xl tracking-tight">Message sent</h2>
        <p className="mt-3 max-w-md text-slate">{state.message}</p>
        <button type="button" onClick={() => { started.current = Date.now(); setAgain(state); }} className="btn btn-navy mt-7">Send another message</button>
      </div>
    );
  }

  // React clears a form after its action runs. Sending it ourselves keeps what the visitor typed if
  // something needs correcting. Without JavaScript the plain form action still works.
  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (elapsed.current) elapsed.current.value = String(Date.now() - started.current);
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  const v = state.values;
  const e = state.errors;
  const described = (name: keyof FormState["errors"]) => ({ "aria-invalid": Boolean(e[name]), "aria-describedby": e[name] ? `${name}-error` : undefined });
  const problem = (name: keyof FormState["errors"]) => (e[name] ? <span id={`${name}-error`} className="mt-1.5 block text-base font-semibold text-[#B3261E]">{e[name]}</span> : null);

  return (
    <form ref={form} action={action} noValidate onSubmit={submit} className="contact-form overflow-hidden rounded-card bg-white p-6 text-navy shadow-[0_24px_70px_-38px_rgb(0_24_72/.65)] ring-1 ring-navy/5 sm:p-10">
      {heading ? <div className="contact-form-heading mb-7 border-b border-line pb-6"><p className="eyebrow text-link">Start here</p><h2 className="mt-2 text-2xl tracking-tight sm:text-3xl">{heading}</h2>{description ? <p className="mt-2 max-w-xl text-slate">{description}</p> : null}</div> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="form-section-label sm:col-span-2"><span>01</span><strong>Your contact details</strong></div>
        <label>Your name<input name="name" autoComplete="name" required maxLength={100} defaultValue={v.name} className={field} {...described("name")} />{problem("name")}</label>
        <label>Email<input name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} required maxLength={200} defaultValue={v.email} className={field} {...described("email")} />{problem("email")}</label>
        <label><span className="field-label-heading">Phone or WhatsApp <span className="text-slate">(optional)</span></span><input name="phone" type="tel" autoComplete="tel" maxLength={40} defaultValue={v.phone} className={field} {...described("phone")} />{problem("phone")}</label>
        <label>
          <span className="field-label-heading"><span className="form-section-label mb-0"><span>02</span><strong>Shape the project</strong></span><span>What do you need?</span></span>
          <select name="service" value={service} onChange={(ev) => setService(ev.target.value)} className={field}>
            <option value="">Not sure yet</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          </select>
        </label>
        <label className="sm:col-span-2">Tell us about it<textarea name="message" rows={6} required maxLength={5000} defaultValue={v.message} className={`${field} resize-y`} {...described("message")} />{problem("message")}</label>
      </div>
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden"><label>Leave this empty<input name="company_fax" tabIndex={-1} autoComplete="off" /></label></div>
      <input ref={elapsed} type="hidden" name="elapsed" />
      <div className="mt-7 flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={pending} className="btn btn-blue disabled:cursor-wait disabled:opacity-70">{pending ? "Sending…" : "Send message"}</button>
        <div className="max-w-md">
          <p className="text-sm text-slate">We only use your details to reply to this enquiry.</p>
          <p role="alert" className="mt-1 text-base font-semibold text-[#B3261E] empty:hidden">{state.status === "error" ? state.message : ""}</p>
        </div>
      </div>
    </form>
  );
}

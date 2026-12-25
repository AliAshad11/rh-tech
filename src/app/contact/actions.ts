"use server";

import { headers } from "next/headers";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";

export type FormState = {
  status: "idle" | "error" | "success";
  message: string;
  errors: Partial<Record<"name" | "email" | "phone" | "message", string>>;
  values: { name: string; email: string; phone: string; service: string; message: string };
};

const empty = { name: "", email: "", phone: "", service: "", message: "" };

// At most 5 messages from one address in 10 minutes. Kept in memory, so it resets when the server restarts.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= LIMIT) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const oneLine = (v: FormDataEntryValue | null, max: number) => String(v ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);

export async function sendEnquiry(_previous: FormState, form: FormData): Promise<FormState> {
  const values = {
    name: oneLine(form.get("name"), 100),
    email: oneLine(form.get("email"), 200),
    phone: oneLine(form.get("phone"), 40),
    service: oneLine(form.get("service"), 60),
    message: String(form.get("message") ?? "").trim().slice(0, 5000),
  };
  const fail = (message: string, errors: FormState["errors"] = {}): FormState => ({ status: "error", message, errors, values });

  const errors: FormState["errors"] = {};
  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(values.email)) errors.email = "Enter an email address like name@example.com.";
  if (values.phone && !/^[+()\d\s-]{7,}$/.test(values.phone)) errors.phone = "Enter a phone number, or leave this empty.";
  if (values.message.length < 10) errors.message = "Tell us a little more, at least 10 characters.";
  if (Object.keys(errors).length) return fail("Some details need fixing. Check the messages under the fields.", errors);

  // Spam checks: a hidden field people never see, a form sent faster than anyone can type, and too many links.
  const elapsed = Number(form.get("elapsed"));
  const tooFast = form.get("elapsed") !== null && form.get("elapsed") !== "" && elapsed < 2500;
  if (form.get("company_fax") || tooFast) return fail(`We could not send that. Wait a few seconds and try again, or email ${site.email}.`);
  if ((values.message.match(/https?:\/\/|www\./gi) ?? []).length > 3) return fail("Your message has too many links. Keep up to three and send it again.");

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (tooMany(ip)) return fail(`You have sent several messages in a short time. Try again in 10 minutes, or email ${site.email}.`);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is missing, so the message was not sent. See README.md.");
    return fail(`The form cannot send right now. Email us at ${site.email} and we will reply from there.`);
  }

  const service = getService(values.service)?.name ?? "Not chosen";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "RH Tech website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || site.email],
        reply_to: values.email,
        subject: `Website enquiry from ${values.name}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\nPhone: ${values.phone || "Not given"}\nService: ${service}\n\n${values.message}\n`,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  } catch (error) {
    console.error("[contact] The message was not sent.", error);
    return fail(`Your message was not sent because our mail service did not answer. Try again, or email ${site.email}.`);
  }

  return { status: "success", message: `Thank you, ${values.name}. Your message is in our inbox and we will reply to ${values.email}.`, errors: {}, values: empty };
}

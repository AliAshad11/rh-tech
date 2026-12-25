import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: { absolute: "Page not found | RH Tech" }, robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-blue [clip-path:polygon(72%_0,100%_0,100%_100%,48%_100%)] max-md:hidden" />
      <div className="wrap flex min-h-[calc(100dvh-5rem)] flex-col justify-center py-20">
        <p aria-hidden="true" className="font-head text-[clamp(6rem,19vw,17rem)]/[0.9] font-semibold tracking-[-0.06em]">404</p>
        <h1 className="mt-7 text-[clamp(1.6rem,3vw,2.6rem)]/[1.15] tracking-tight">This page does not exist</h1>
        <p className="lead mt-4 max-w-md text-frost">The address may have a typing mistake, or the page may have moved. Try one of these instead.</p>
        <div className="mt-9 flex flex-wrap gap-3.5"><Link href="/" className="btn btn-swoosh">Go to the homepage</Link><Link href="/services" className="btn btn-outline">Services</Link><Link href="/portfolio" className="btn btn-outline">Portfolio</Link></div>
      </div>
    </section>
  );
}

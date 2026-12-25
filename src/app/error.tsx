"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="wrap section min-h-[60dvh]">
      <h1 className="h-hero max-w-3xl">This page did not load</h1>
      <p className="lead mt-6 max-w-md text-slate">Something went wrong on our side. Loading it again usually fixes it.</p>
      <button type="button" onClick={reset} className="btn btn-blue mt-8">Load it again</button>
    </section>
  );
}

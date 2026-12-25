import type { ReactNode } from "react";
import { CheckIcon } from "./icons";

/* One extra section for each service page, made for the question people ask about that service. */

const Shell = ({ heading, text, children, className = "" }: { heading: string; text?: string; children: ReactNode; className?: string }) => (
  <section className={`section ${className}`}>
    <div className="wrap"><div className="mb-10 max-w-3xl"><h2 className="h-section">{heading}</h2>{text ? <p className="mt-5 max-w-xl opacity-85">{text}</p> : null}</div>{children}</div>
  </section>
);
const Slash = ({ items, bar = "before:bg-blue" }: { items: string[]; bar?: string }) => (
  <ul className="flex flex-col gap-3">{items.map((t) => <li key={t} className={`grid grid-cols-[0.75rem_1fr] gap-3.5 before:mt-2.5 before:h-2.5 before:-skew-x-12 ${bar}`}>{t}</li>)}</ul>
);

function Custom() {
  return (
    <Shell heading="Do you need a custom build?" text="It costs more than a template, so it should earn its place. Here is how we decide.">
      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-card bg-navy p-7 text-white sm:p-10"><h3 className="h-card mb-6">Build it in code when</h3><Slash bar="before:bg-swoosh" items={["Prices depend on rules, such as distance, dates or vehicle size", "You need many similar pages, for example one for every town", "Customers log in to manage a booking or an order", "It has to connect to a system you already run", "Speed matters because most visitors come from adverts or search"]} /></div>
        <div className="rounded-card bg-sky p-7 sm:p-10"><h3 className="h-card mb-6">Use a ready-made platform when</h3><Slash items={["You have a handful of pages that change now and then", "You want to write articles yourself", "A standard contact form is enough", "You need to be online quickly on a small budget"]} /></div>
      </div>
    </Shell>
  );
}

function Platforms() {
  const p = [
    { name: "WordPress", tone: "bg-navy text-white", best: "Best for content and flexibility", fits: ["Blogs, news and many pages", "Shops with WooCommerce", "Features added with plugins"], mind: "You look after hosting, updates and backups, or we do it for you." },
    { name: "Squarespace", tone: "bg-sky text-navy", best: "Best for looks without the upkeep", fits: ["Portfolios, studios and restaurants", "Simple shops and bookings", "Hosting and updates included"], mind: "Less freedom to add unusual features later." },
    { name: "Wix", tone: "bg-swoosh text-navy", best: "Best for quick changes by anyone", fits: ["Small local businesses", "Drag-and-drop editing", "Bookings and events built in"], mind: "Moving to another platform later means rebuilding the pages." },
  ];
  return (
    <Shell heading="Which one fits you?" className="bg-mist">
      <div className="grid gap-5 lg:grid-cols-3">{p.map((x) => <div key={x.name} className={`lift flex flex-col rounded-card p-7 sm:p-8 ${x.tone}`}><h3 className="text-[1.7rem]/tight tracking-tight">{x.name}</h3><p className="mt-2 mb-6 font-semibold">{x.best}</p><Slash bar="before:bg-current" items={x.fits} /><p className="mt-7 border-t border-current/30 pt-5 text-[1.0625rem]/normal"><strong className="font-semibold">Keep in mind:</strong> {x.mind}</p></div>)}</div>
    </Shell>
  );
}

function ShopifyChecks() {
  const checks = ["A test order goes through on a phone", "Delivery prices are right for every zone", "Order emails carry your name and logo", "Refund and delivery policies are published", "Stock numbers match your shelves", "Every photo loads quickly", "Discount codes work once, not twice", "The domain and email address are connected"];
  return (
    <Shell heading="What we check before you open" text="A store gets one opening day. We go through this list first." className="bg-navy text-white">
      <ul className="grid gap-x-12 sm:grid-cols-2">{checks.map((c) => <li key={c} className="flex items-center gap-4 border-t border-white/25 py-5 text-xl"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-swoosh text-navy"><CheckIcon className="size-5" /></span>{c}</li>)}</ul>
    </Shell>
  );
}

function Selling() {
  const rows = [["You sell to the public and post parcels", "Shopify", "Checkout, stock and delivery are ready made."], ["Your site already runs on WordPress", "WooCommerce", "The shop sits inside the website you know."], ["You sell in bulk and quote each order", "Custom catalogue", "Buyers send a list and you reply with a price."], ["Your prices follow unusual rules", "Custom build", "The rules are written into the order form."]];
  return (
    <Shell heading="How do you sell now?" text="The answer usually decides the system." className="bg-mist">
      <ul className="overflow-hidden rounded-card bg-white">{rows.map(([a, b, c]) => <li key={a} className="grid gap-x-8 gap-y-1 border-b border-line px-6 py-7 last:border-0 sm:px-9 md:grid-cols-[1.3fr_0.9fr_1.2fr] md:items-baseline"><span className="text-xl">{a}</span><strong className="font-head text-xl font-semibold tracking-tight text-link">{b}</strong><span className="text-slate">{c}</span></li>)}</ul>
    </Shell>
  );
}

function States() {
  const s = [["Before", "Nothing here yet", "You have no bookings. Choose a day to make your first one.", "bg-white"], ["During", "Checking times", "This takes a few seconds. You can leave the page open.", "bg-sky"], ["When it fails", "That time has gone", "Someone booked it a moment ago. 3pm and 4pm are still free.", "bg-swoosh"], ["After", "You are booked in", "Thursday at 3pm. We have emailed you the address.", "bg-blue text-white"]];
  return (
    <Shell heading="We design the moments people forget" text="A booking screen is easy when everything works. These four states decide whether someone finishes." className="bg-navy text-white">
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{s.map(([when, title, text, tone]) => <li key={when} className="lift"><p className="mb-3 text-frost">{when}</p><div className={`flex min-h-64 flex-col justify-end rounded-card p-6 text-navy ${tone}`}><h3 className="text-2xl tracking-tight">{title}</h3><p className="mt-2 text-[1.0625rem]/normal">{text}</p></div></li>)}</ol>
    </Shell>
  );
}

function Files() {
  const f = [["SVG and PDF", "Signs, vehicles and anything large. Stays sharp at any size."], ["Print PDF", "Flyers and brochures, with bleed and CMYK colour for the printer."], ["PNG", "Websites and documents, with a transparent background."], ["JPG", "Photos and social posts, in the sizes each platform asks for."], ["Editable originals", "The working file, so another designer can carry on from it."]];
  return (
    <Shell heading="The files you receive" text="You should never have to ask a designer for “the other version”." className="bg-navy text-white">
      <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">{f.map(([a, b], i) => <div key={a} className={`rounded-card bg-[#0A2A66] p-7 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}><dt className="font-head text-[1.6rem]/tight font-semibold tracking-tight text-swoosh">{a}</dt><dd className="mt-3 text-[1.0625rem]/normal">{b}</dd></div>)}</dl>
    </Shell>
  );
}

function Shapes() {
  const s = [["Vertical, 9:16", "Reels, TikTok, Shorts and Stories", "aspect-[9/16] w-36 sm:w-44", "bg-blue text-white"], ["Portrait, 4:5", "Instagram and Facebook feed", "aspect-[4/5] w-44 sm:w-52", "bg-swoosh text-navy"], ["Square, 1:1", "Adverts and product clips", "aspect-square w-44 sm:w-52", "bg-sky-deep text-navy"], ["Wide, 16:9", "YouTube, websites and screens in your shop", "aspect-video w-full max-w-sm", "bg-navy text-white"]];
  return (
    <Shell heading="One shoot, four shapes" text="Each platform crops differently. We frame every version, so nobody loses the top of their head." className="bg-mist">
      <ul className="flex flex-wrap items-end gap-x-7 gap-y-10">{s.map(([name, where, size, tone]) => <li key={name} className="max-w-full"><div className={`flex items-end rounded-card p-5 ${size} ${tone}`}><span className="font-head text-lg/tight font-semibold tracking-tight">{name}</span></div><p className="mt-3.5 max-w-60 text-[1.0625rem]/normal text-slate">{where}</p></li>)}</ul>
    </Shell>
  );
}

function SeoHonest() {
  return (
    <Shell heading="What we promise, and what we do not" className="bg-blue text-white">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-card bg-white p-7 text-navy sm:p-10"><h3 className="h-card mb-6">We will</h3><Slash items={["Tell you what we changed each month", "Give you access to your own Search Console and Analytics", "Write pages that are useful to read", "Say so when a phrase is not worth chasing"]} /></div>
        <div className="rounded-card bg-navy p-7 sm:p-10"><h3 className="h-card mb-6">We will not</h3><Slash bar="before:bg-swoosh" items={["Guarantee a position on Google", "Buy links or hide text on your pages", "Publish the same page with only the town name changed", "Keep your accounts if you decide to leave"]} /></div>
      </div>
    </Shell>
  );
}

function PostIdeas() {
  const p = [["Monday", "Answer a question", "The one customers ask most, in three slides.", "bg-navy text-white"], ["Wednesday", "Show the work", "A short clip of something being made, packed or fixed.", "bg-swoosh text-navy"], ["Friday", "Make the offer", "One product or service, one price, one way to order.", "bg-blue text-white"], ["Any day", "Reply", "Comments and messages, handled as they arrive.", "bg-white text-navy"]];
  return (
    <Shell heading="A week that does not run out of ideas" text="Your plan will be your own. This is the kind of rhythm that is easy to keep up." className="bg-mist">
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{p.map(([d, t, x, tone], i) => <li key={d} className={`lift flex min-h-72 flex-col justify-between rounded-card p-7 ${tone} ${i % 2 ? "lg:mt-12" : ""}`}><span>{d}</span><div><h3 className="text-2xl/tight tracking-tight">{t}</h3><p className="mt-2.5 text-[1.0625rem]/normal">{x}</p></div></li>)}</ol>
    </Shell>
  );
}

function Handover() {
  const r = [["Reads new enquiries and labels them", "Decides what to charge"], ["Finds the answer in your documents", "Approves the reply before it goes"], ["Copies details into your spreadsheet", "Handles complaints and refunds"], ["Reminds people about unpaid invoices", "Speaks to anyone who is upset"]];
  return (
    <Shell heading="Who does what" text="Automation works best with a clear line between the two." className="bg-navy text-white">
      <div className="grid gap-5 lg:grid-cols-2">{[["The software", 0, "bg-swoosh text-navy", "before:bg-navy"], ["Your team", 1, "bg-[#0A2A66]", "before:bg-swoosh"]].map(([title, i, tone, bar]) => <div key={title as string} className={`rounded-card p-7 sm:p-10 ${tone}`}><h3 className="h-card mb-6">{title}</h3><Slash bar={bar as string} items={r.map((x) => x[i as number])} /></div>)}</div>
    </Shell>
  );
}

const map: Record<string, () => ReactNode> = { "custom-website-development": Custom, "wordpress-squarespace-wix-development": Platforms, "shopify-stores": ShopifyChecks, "ecommerce-solutions": Selling, "ui-ux-design": States, "graphic-design": Files, "video-editing": Shapes, seo: SeoHonest, "social-media-management": PostIdeas, "ai-automation": Handover };
export function ServiceFeature({ slug }: { slug: string }) {
  const Section = map[slug];
  return Section ? <Section /> : null;
}

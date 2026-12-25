/** Company details. Change them here and they update across the whole site. */

// Digits only, with the country code. Pakistani mobiles are 92 + 10 digits.
const whatsappDigits = "923158278337";

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

export const site = {
  name: "RH Tech",
  url: resolveSiteUrl(),
  email: "rhtech374@gmail.com",
  whatsappDigits,
  whatsappDisplay: "+92 315 8278337",
  area: "Gulberg",
  city: "Islamabad",
  country: "Pakistan",
  mapQuery: "Gulberg, Islamabad, Pakistan",
  description:
    "RH Tech is a web and digital studio in Gulberg, Islamabad. We build websites and online shops, and handle design, video, SEO, social media and automation.",
} as const;

export const whatsappIsValid = /^923\d{9}$/.test(whatsappDigits);

export function whatsappLink(message = "Hi RH Tech, I would like to talk about a project.") {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

/** Company details. Change them here and they update across the whole site. */

// Digits only, with the country code. Pakistani mobiles are 92 + 10 digits.
const whatsappDigits = "923158278337";

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
    const url = explicit || "https://rh-tech12.vercel.app";
  return url.replace(/\/+$/, "");
}

export const site = {
  name: "RH Tech",
  url: resolveSiteUrl(),
  email: "rhtech374@gmail.com",
  whatsappDigits,
  whatsappDisplay: "+92 315 8278337",
  area: "Gulberg Greens",
  city: "Islamabad",
  country: "Pakistan",
  mapQuery: "Gulberg Greens, Islamabad, Pakistan",
  description:
    "RH Tech, based in Gulberg Greens, Islamabad, offers custom website development, WordPress, Squarespace and Wix development, Shopify stores, e-commerce solutions, mobile app development for Android and iOS, UI/UX design, graphic design, video editing, SEO, social media management, AI chatbot development, generative AI, AI automation and business process automation.",
} as const;

export const whatsappIsValid = /^923\d{9}$/.test(whatsappDigits);

export function whatsappLink(message = "Hi RH Tech, I would like to talk about a project.") {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

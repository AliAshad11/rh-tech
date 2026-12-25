import type { NextConfig } from "next";
import { site, whatsappIsValid } from "./src/lib/site";

if (!whatsappIsValid) {
  console.warn(
    `\n[RH Tech] The WhatsApp number "${site.whatsappDisplay}" is not a complete Pakistani mobile number ` +
      `(+92 and 10 digits). WhatsApp links will not open a chat until you correct it in src/lib/site.ts.\n`,
  );
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75] },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;

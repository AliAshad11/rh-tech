import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { countries } from "@/lib/projects";
import { services } from "@/lib/services";
import { site, whatsappIsValid } from "@/lib/site";
import "./globals.css";

const zalando = localFont({ src: "../assets/fonts/ZalandoSansExpanded.woff2", variable: "--font-zalando", weight: "200 900", display: "swap" });
const atkinson = localFont({ src: "../assets/fonts/AtkinsonHyperlegibleNext.woff2", variable: "--font-atkinson", weight: "200 800", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Web and digital studio in Islamabad`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },  verification: { google: "_eaJnWmnq26EdRiNPa4qlQzuRK5185fEzgeVzf24G4A" },
};
export const viewport: Viewport = { themeColor: "#001848" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${zalando.variable} ${atkinson.variable}`}>
      <body>
        <a href="#main" className="btn btn-navy fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Header services={services.map(({ slug, navName, short }) => ({ slug, name: navName, short }))} />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd
          data={{
            "@type": "ProfessionalService",
            "@id": `${site.url}/#business`,
            name: site.name,
            foundingDate: "2024-08",
            founder: { "@type": "Person", name: "Ali Ashad" },
            url: site.url,
            description: site.description,
            email: site.email,
            ...(whatsappIsValid ? { telephone: `+${site.whatsappDigits}` } : {}),
            image: `${site.url}/og.jpg`,
            logo: `${site.url}/logo.png`,
            address: { "@type": "PostalAddress", streetAddress: site.area, addressLocality: site.city, addressCountry: "PK" },
            areaServed: ["Islamabad, Pakistan", ...countries], sameAs: ["https://www.instagram.com/rhtech_12/", "https://share.google/TosSpkKieON3M30t0", "https://www.facebook.com/profile.php?id=61576859412526"], openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
            knowsAbout: services.map((s) => s.name),
          }}
        />
      </body>
    </html>
  );
}

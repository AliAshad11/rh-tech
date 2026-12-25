import type { StaticImageData } from "next/image";
import a1 from "@/assets/projects/a1-airport-cars.jpg";
import eq from "@/assets/projects/eq-kid-books.jpg";
import gmco from "@/assets/projects/get-more-customers-online.jpg";
import juvinile from "@/assets/projects/juvinile-enterprises.jpg";
import medidiag from "@/assets/projects/medi-diag-africa.jpg";
import mst from "@/assets/projects/mst-hire.jpg";
import royal from "@/assets/projects/royal-britain-airport-transfer.jpg";
import gatwick from "@/assets/projects/taxi-from-gatwick.jpg";
import heart from "@/assets/projects/the-heart-clinic.jpg";

export const industries = {
  travel: "Travel and transfers",
  health: "Health",
  shops: "Shops and products",
  business: "Business services",
} as const;
export type Industry = keyof typeof industries;

export type Project = {
  slug: string;
  name: string;
  industry: Industry;
  platform: "Custom website" | "WordPress" | "Shopify";
  location: string;
  country: string;
  domain: string;
  summary: string;
  detail: string;
  features: string[];
  /** Leave out until you have a real screenshot. The page then shows a designed cover with the name. */
  image?: StaticImageData;
  /** Set to false to hide a project everywhere, for example while its website is offline. */
  published?: boolean;
};

const all: Project[] = [
  {
    slug: "the-heart-clinic",
    name: "The Heart Clinic",
    industry: "health",
    platform: "Custom website",
    location: "Luton, UK",
    country: "United Kingdom",
    domain: "theheart.clinic",
    summary: "A private cardiac diagnostics clinic. Patients can see test prices, book an appointment and read health articles.",
    detail:
      "People looking for a heart test want three answers quickly: which test they need, what it costs and how soon they can have it. The site puts those first, then gives each test, location and medical its own page.",
    features: ["A page for each heart test, with the price shown", "Appointment request form with service, location and date", "Clinic and home visit location pages", "Full price list and booking information", "Heart health articles hub"],
    image: heart,
  },
  {
    slug: "eq-kid-books",
    name: "EQ Kid Books",
    industry: "shops",
    platform: "Shopify",
    location: "Austin, USA",
    country: "United States",
    domain: "eqkidbooks.com",
    summary: "A book shop with free resources for a children's emotional-intelligence publisher.",
    detail:
      "The publisher sells picture books and activities to parents and teachers, and gives away worksheets for free. The shop keeps those three things separate, so a visitor can go straight to buying or straight to the free library.",
    features: ["Online shop for books and activities", "Free resource library", "Gift cards and seasonal sale page", "Newsletter sign-up", "Pages about the author, story and mission"],
    image: eq,
  },
  {
    slug: "a1-airport-cars",
    name: "A1 Airport Cars",
    industry: "travel",
    platform: "Custom website",
    location: "Luton, UK",
    country: "United Kingdom",
    domain: "a1airportcars.co.uk",
    summary: "Airport taxi booking with instant quotes and a manage-booking area.",
    detail:
      "Most visitors arrive knowing their airport and their date. The quote form is the first thing on the page, and people who have already booked can go back in and manage the journey themselves.",
    features: ["Instant quote form for airport journeys", "Manage My Booking area", "Fleet section with passenger and luggage limits", "Pages for each airport and city", "Complaint and lost property form"],
    image: a1,
  },
  {
    slug: "juvinile-enterprises",
    name: "Juvinile Enterprises",
    industry: "shops",
    platform: "Custom website",
    location: "Sialkot, Pakistan",
    country: "Pakistan",
    domain: "juvinile.com.pk",
    summary: "A wholesale catalogue of boxing, MMA and fitness gear with bulk enquiries.",
    detail:
      "Juvinile makes combat sports gear and sells it in bulk to other businesses. Buyers browse by sport and by product series, add what they want to a basket and send it as an enquiry.",
    features: ["Large product catalogue sorted by sport", "Product series with their own pages", "Basket for bulk enquiries", "Quick view and product codes", "New arrivals section"],
    image: juvinile,
  },
  {
    slug: "royal-britain-airport-transfer",
    name: "Royal Britain Airport Transfer",
    industry: "travel",
    platform: "Custom website",
    location: "West Drayton, UK",
    country: "United Kingdom",
    domain: "theroyalbritainairporttransfer.com",
    summary: "A fixed-price airport taxi service with quotes, route pages and a fare table.",
    detail:
      "The company covers airports, cruise ports and cities across the UK. Each has its own page, and popular fares are published in a table so people can check a price before filling in a form.",
    features: ["Quote form with pickup date and time", "Published table of popular fares", "Airport, cruise port and city pages", "Manage Booking area", "Fleet page"],
    image: royal,
  },
  {
    slug: "medi-diag-africa",
    name: "Medi-Diag Africa",
    industry: "health",
    platform: "WordPress",
    location: "Cameroon and Ireland",
    country: "Cameroon",
    domain: "medidiag-africa.com",
    summary: "A medical diagnostics distributor for African healthcare providers.",
    detail:
      "The buyers here are clinics and laboratories, so the site explains the equipment in plain terms and leads to a consultation request rather than a checkout.",
    features: ["Consultation request form on the first screen", "Pages for molecular diagnostics and FeNO testing", "WhatsApp contact", "Frequently asked questions", "Blog"],
    image: medidiag,
  },
  {
    slug: "mst-hire",
    name: "MST Hire",
    industry: "travel",
    platform: "Custom website",
    location: "Birmingham, UK",
    country: "United Kingdom",
    domain: "msthire.com",
    summary: "Luxury chauffeur and car hire with a premium fleet and online booking.",
    detail:
      "Weddings, business travel and self-drive hire each bring a different customer. They get separate pages, and every car has a button that opens the quote form with that vehicle already chosen.",
    features: ["Fleet showcase with a quote button for each car", "Pages for chauffeurs, weddings, self drive and business", "Online quote form", "Frequently asked questions", "Booking and cancellation policy"],
    image: mst,
  },
  {
    slug: "taxi-from-gatwick",
    name: "Taxi From Gatwick",
    industry: "travel",
    platform: "Custom website",
    location: "Redhill, UK",
    country: "United Kingdom",
    domain: "taxifromgatwick.co.uk",
    summary: "A pre-booked Gatwick taxi and minibus service with a fixed-fare form.",
    detail:
      "The form asks only for a pickup and a drop-off, with a button to swap them for the return journey. Below it, the page compares vehicles from a saloon to a 16-seat minibus.",
    features: ["Two-field quote form with a swap button", "Vehicle guide from saloon to 16-seat minibus", "Local pages for airports and towns", "Terminal guide for Gatwick", "Frequently asked questions"],
    image: gatwick,
  },
  {
    slug: "get-more-customers-online",
    name: "Get More Customers Online",
    industry: "business",
    platform: "WordPress",
    location: "Letterkenny, Ireland",
    country: "Ireland",
    domain: "getmorecustomersonline.ie",
    summary: "A local SEO and web design agency site with case studies and call booking.",
    detail: "The agency works with small businesses in Donegal and across Ireland. The site explains each service, shows case studies and gives visitors two ways to start: a form or a call.",
    features: ["Enquiry form with a choice of service", "Separate SEO and web design pages", "Case studies", "Book a call button", "Blog"],
    image: gmco,
  },
  {
    slug: "a-to-b-transfers",
    name: "A to B Transfers",
    industry: "travel",
    platform: "Custom website",
    location: "Luton, UK",
    country: "United Kingdom",
    domain: "atobtransfers.co.uk",
    summary: "Fixed-price airport, cruise port and city transfers with instant quotes.",
    detail: "A booking website for a Luton transfer company. Visitors get a fixed price for airport, cruise port and city journeys before they commit.",
    features: ["Instant quotes", "Fixed prices", "Airport, cruise port and city transfers"],
  },
  {
    slug: "rb-airport-transfers",
    name: "RB Airport Transfers",
    industry: "travel",
    platform: "Custom website",
    location: "Heathrow, UK",
    country: "United Kingdom",
    domain: "therbairporttransfer.co.uk",
    summary: "Chauffeur-driven airport, cruise, corporate and luxury travel.",
    detail: "A website for a chauffeur company near Heathrow, covering airport and cruise transfers, corporate travel and luxury journeys.",
    features: ["Airport and cruise transfers", "Corporate travel", "Luxury chauffeur journeys"],
  },
  {
    slug: "na-airport-transfers",
    name: "NA Airport Transfers",
    industry: "travel",
    platform: "Custom website",
    location: "Luton, UK",
    country: "United Kingdom",
    domain: "naairporttransfers.co.uk",
    summary: "UK airport and city transfers with quotes, booking and a fleet showcase.",
    detail: "A booking website for airport and city transfers across the UK, with quotes and a fleet page so passengers can pick a vehicle that fits.",
    features: ["Quotes and booking", "Fleet showcase", "Airport and city transfers"],
  },
  {
    slug: "hs-digital-services",
    name: "HS Digital Services",
    industry: "business",
    platform: "Custom website",
    location: "Remote",
    country: "",
    domain: "hsdigitalservices.com",
    summary: "BPO and call-centre services with pricing and quote requests.",
    detail: "A website for a remote outsourcing and call-centre company, with published pricing and a way to request a quote.",
    features: ["Service pages for outsourcing and call-centre work", "Pricing", "Quote requests"],
  },
  {
    slug: "vitaledge",
    name: "VitalEdge",
    industry: "health",
    platform: "WordPress",
    location: "London, UK",
    country: "United Kingdom",
    domain: "vitaledge.life",
    summary: "A genomics brand offering DNA testing for children and teens.",
    detail: "A WordPress website for a London genomics brand that offers DNA testing for children and teenagers.",
    features: ["DNA testing information for parents"],
    // Its hosting account showed "Account Suspended" on 25 December 2026. Remove this line once it is back online.
    published: false,
  },
];

export const projects = all.filter((p) => p.published !== false);
export const featuredProjects = ["the-heart-clinic", "eq-kid-books", "a1-airport-cars", "juvinile-enterprises"].map((slug) => projects.find((p) => p.slug === slug)!);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const countries = [...new Set(projects.map((p) => p.country).filter(Boolean))];
export const travelCount = projects.filter((p) => p.industry === "travel").length;

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
export const inWords = (n: number) => words[n] ?? String(n);
export const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

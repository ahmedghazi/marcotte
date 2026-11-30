const website = {
  pathPrefix: "/", // Prefix for all links. If you deploy your site to example.com/portfolio your pathPrefix should be "portfolio"
  title: "Marcotte", // Navigation and Site Title
  titleAlt: "Marcotte", // Title for JSONLD
  description: "Aïdan Marcotte —  Floral Design — Florist in Paris",
  headline: "Marcotte - Agence de communication digitale", // Headline for schema.org JSONLD
  url: "https://marcotte.fr", // Domain of your site. No trailing slash!
  image:
    "https://marcotte.fr/media/flowers-optim/Marcotte_Flowers_1-optim.webp", // Used for SEO
  ogLanguage: "fr_FR", // Facebook Language

  // JSONLD / Manifest
  faviconLetter: "B",
  favicon: "src/images/logo.png", // Used for manifest favicon generation
  shortName: "aeai", // shortname for manifest. MUST be shorter than 12 characters
  author: "aeai", // Author for schemaORGJSONLD
  themeColor: "#000000",
  backgroundColor: "#000000",

  // Business info, shared by llms.txt and the Florist JSON-LD
  founder: "Aïdan Marcotte",
  summary:
    "Aïdan Marcotte is a Paris-based floral designer specialising in bespoke flowers and installations for fashion brands, luxury events, editorial productions and private clients.",
  about:
    "Services include floral design for fashion shows, brand activations, showroom displays, product launches, advertising campaigns, editorial photoshoots, set styling, weddings and private events. The studio also provides seasonal bouquets and regular floral arrangements for boutiques, retail spaces, hotels, restaurants and offices.",
  city: "Paris",
  region: "Île-de-France",
  country: "FR",
  areaServed:
    "Paris and Île-de-France, with projects across France and internationally on request",
  services: [
    "Fashion shows",
    "Brand activations",
    "Showroom displays",
    "Product launches",
    "Advertising campaigns",
    "Editorial photoshoots",
    "Set styling",
    "Weddings",
    "Private events",
    "Seasonal bouquets",
    "Regular floral arrangements for boutiques, retail spaces, hotels, restaurants and offices",
  ],
  languages: ["French", "English"],
  email: "hello@marcotte.fr",

  instagram: "https://instagram.com/marcotte.paris",
  twitter: "", // Twitter Username
  facebook: "", // Facebook Site Name
  googleAnalyticsID: "",

  skipNavId: "reach-skip-nav", // ID for the "Skip to content" a11y feature
};

export default website;

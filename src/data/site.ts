export const site = {
  name: "Sisra Technologies",
  legalName: "Sisra Technologies Private Limited",
  tagline: "Thoughtful technology, built with care.",
  description:
    "Sisra Technologies is a Hyderabad-based technology company building practical software, digital products, and talent solutions for growing businesses.",
  url: "https://sisiratechnologies.com",
  email: "info@sisiratechnologies.com",
  location: "Hyderabad, Telangana, India",
  // Registered details kept factual; full registered address is NOT published without owner confirmation (Q4).
  registered: {
    cin: "U78100TS2025PTC194763",
    incorporated: "27 February 2025",
    roc: "Registrar of Companies, Hyderabad",
    jurisdiction: "Telangana, India",
  },
  nav: [
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
  ],
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  outcomes: string[];
  forWho: string[];
  status: "confirmed-website" | "proposed";
  statusNote: string;
};

export const services: Service[] = [
  {
    slug: "product-engineering",
    name: "Product engineering",
    short: "Web and software products, built to ship and easy to maintain.",
    description:
      "We design and build web applications and digital products with a focus on clarity, performance, and long-term maintainability. From a first version to a working product, we keep the scope honest and the craft high.",
    outcomes: [
      "A working product your customers can actually use",
      "Clean, maintainable code you can build on",
      "Responsive interfaces that work on every device",
    ],
    forWho: ["Startups launching a first product", "Businesses replacing manual workflows", "Teams that need a dependable build partner"],
    status: "proposed",
    statusNote: "Service area described on the current website as technology solutions; confirm delivery scope with the owner before publishing as a core offering.",
  },
  {
    slug: "talent-solutions",
    name: "Talent solutions",
    short: "Recruitment and staffing support that connects the right people to the right work.",
    description:
      "We help organisations find and onboard capable people, and we help candidates find roles where they can do meaningful work. Our approach is practical: clear requirements, honest communication, and a focus on fit.",
    outcomes: [
      "Role definitions that attract the right candidates",
      "A structured, respectful hiring process",
      "Support from search through onboarding",
    ],
    forWho: ["Growing companies hiring their next team members", "Organisations building a technical team", "Professionals looking for their next role"],
    status: "confirmed-website",
    statusNote: "Talent/recruitment solutions are the primary offering stated on sisiratechnologies.com and align with the company's registered employment-activities classification (NIC 78100). Confirm current service details with the owner.",
  },
  {
    slug: "digital-workplace",
    name: "Digital workplace & support",
    short: "Practical help modernising the tools and workflows your team relies on.",
    description:
      "From moving everyday work to reliable cloud tools to improving the workflows around them, we help small teams work with less friction. We favour sensible, well-understood tools over complexity.",
    outcomes: [
      "Simpler day-to-day operations",
      "Tools your team can actually adopt",
      "A clear plan instead of a confusing pile of software",
    ],
    forWho: ["Small businesses modernising how they work", "Teams outgrowing spreadsheets and ad-hoc processes"],
    status: "proposed",
    statusNote: "Digital transformation / cloud support is referenced on the current website; confirm specific capabilities with the owner before publishing as a delivered service.",
  },
];

export type ProductConcept = {
  slug: string;
  name: string;
  label: string;
  tagline: string;
  summary: string;
  audience: string[];
  problem: string;
  solution: string;
  features: string[];
  status: "Concept" | "Product demonstration" | "Internal prototype";
};

export const products: ProductConcept[] = [
  {
    slug: "menuai",
    name: "MenuAI",
    label: "Concept",
    tagline: "A digital menu that helps guests choose with confidence.",
    summary:
      "A concept for restaurants and cafes: a QR-based menu with clear dish information, language support, and a simple ordering flow — designed to be easy for guests and easy for staff to keep up to date.",
    audience: ["Restaurants & cafes", "Hotels", "Cloud kitchens"],
    problem:
      "Paper menus are hard to update, hard to read on a phone, and give guests little help when they have dietary needs or questions about a dish.",
    solution:
      "MenuAI is a mobile-first digital menu concept. Guests browse a clear, photo-led menu, filter by preferences, and place an order from their table. Staff manage items and availability from a simple dashboard.",
    features: [
      "QR-code menu guests can open instantly",
      "Dish details with ingredients and dietary markers (restaurant-provided)",
      "Language-friendly menu view",
      "Simple order flow and table-side requests",
      "Menu & availability management for staff",
      "A basic view of popular items and busy hours",
    ],
    status: "Concept",
  },
  {
    slug: "flathisab",
    name: "FlatHisab",
    label: "Concept",
    tagline: "Clear, shared records for apartment communities.",
    summary:
      "A concept for resident associations: a straightforward place to track maintenance dues, expenses, and receipts so committees and residents see the same numbers.",
    audience: ["Apartment associations", "Resident welfare groups", "Property managers"],
    problem:
      "Community finances often live in spreadsheets and message threads — which makes dues, expenses, and receipts hard to track and easy to dispute.",
    solution:
      "FlatHisab is a community finance concept. A committee records income and expenses, tracks who has paid, and shares clear summaries. Residents can see their own dues and receipts in one place.",
    features: [
      "Flat/unit directory and resident view",
      "Monthly maintenance tracking & due reminders",
      "Income and expense records with categories",
      "Receipt history for residents",
      "At-a-glance monthly summaries for the committee",
      "Admin and resident roles",
    ],
    status: "Concept",
  },
];

export const conceptNote =
  "Concept demonstration — an illustrative product idea showing the kind of software Sisra Technologies can design and build. Not a live product and not in use by customers.";
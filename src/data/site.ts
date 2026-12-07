// Single source of truth for company contact details shown across the site.

export const SITE = {
  name: "OMVI LAB",
  legalName: "OmVindhya Infraprojects LLP",
  tagline: "Soil, Material & Construction Testing",
  phone: { display: "7783081140", href: "tel:7783081140" },
  email: { display: "omvindhyallp@gmail.com", href: "mailto:omvindhyallp@gmail.com" },
  responseTime: "Reply within 2–4 business hours",
  socials: {
    linkedin: "https://www.linkedin.com/",
    x: "https://twitter.com/",
    facebook: "https://www.facebook.com/",
  },
};

export type Office = {
  city: string;
  region: string;
  country: string;
  address: string[];
};

export const OFFICES: Office[] = [
  { city: "Patna", region: "Bihar", country: "INDIA", address: ["Holding No. 421A, Ground Floor, Bank Of India Colony, P.O B.V College , Raja Bazaar, Patna, Bihar"] },
  
];

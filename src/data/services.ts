import type { ServiceIconName } from "@/components/icons";

export type ServiceCategory = "nails" | "spa" | "hair" | "barber";
export type CategoryFilter = "all" | ServiceCategory;

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: number;
  price: number;
  icon: ServiceIconName;
  detail: string;
}

export interface Combo {
  id: string;
  name: string;
  badge: string;
  description: string;
  includes: string[];
  price: number;
  duration: number;
  icon: ServiceIconName;
}

export const categories: {
  id: CategoryFilter;
  label: string;
  shortLabel: string;
}[] = [
  { id: "all", label: "All Services", shortLabel: "All" },
  { id: "nails", label: "Nails & Pedicure", shortLabel: "Nails" },
  { id: "spa", label: "Spa, Facials & Waxing", shortLabel: "Spa" },
  { id: "hair", label: "Hair, Locs & Salon", shortLabel: "Hair" },
  { id: "barber", label: "Barbershop", shortLabel: "Barber" },
];

// Edit this collection to update every service card, booking total and WhatsApp message.
export const services: Service[] = [
  {
    id: "tips-gel-extensions",
    name: "Tips & Gel Extensions",
    category: "nails",
    description: "Clean, lightweight length sealed with a high-shine gel finish.",
    duration: 60,
    price: 1000,
    icon: "nail",
    detail: "Choose your preferred length and shape in your booking message.",
  },
  {
    id: "full-spa-pedicure",
    name: "Full Spa Pedicure",
    category: "nails",
    description: "A restorative soak, detailed nail care and smooth heel finish.",
    duration: 50,
    price: 1000,
    icon: "lotus",
    detail: "Ideal before open shoes, events or simply a slower self-care hour.",
  },
  {
    id: "stiletto-acrylic",
    name: "Stiletto & Sculpted Acrylic Extensions",
    category: "nails",
    description: "Statement length, sculpted for a defined and durable silhouette.",
    duration: 90,
    price: 2200,
    icon: "nail",
    detail: "Bring a reference photo for your preferred stiletto or sculpted shape.",
  },
  {
    id: "classic-manicure-gel",
    name: "Classic Manicure & Gel Polish",
    category: "nails",
    description: "Precise cuticle care, shaping and an even, glossy gel colour.",
    duration: 45,
    price: 800,
    icon: "sparkle",
    detail: "Gel colour is selected with your technician at the parlour.",
  },
  {
    id: "custom-nail-art",
    name: "Custom Nail Art — Per Nail",
    category: "nails",
    description: "Add a hand-finished accent, minimal line work or bold detail.",
    duration: 15,
    price: 50,
    icon: "sparkle",
    detail: "Priced per nail; share your design idea before your appointment.",
  },
  {
    id: "nivea-facial",
    name: "Signature Nivea Facial",
    category: "spa",
    description: "A comforting cleanse and hydration ritual using Nivea skincare.",
    duration: 45,
    price: 2000,
    icon: "lotus",
    detail: "Tell us about sensitivities or active skin concerns when booking.",
  },
  {
    id: "skin-touch-facial",
    name: "Skin Touch Glow Facial",
    category: "spa",
    description: "A refreshing facial focused on a clean, rested-looking glow.",
    duration: 45,
    price: 1500,
    icon: "sparkle",
    detail: "A simple reset before an occasion or as part of your skin routine.",
  },
  {
    id: "full-body-massage",
    name: "Full Body & Deep Tissue Massage",
    category: "spa",
    description: "Focused pressure and unhurried bodywork to release tension.",
    duration: 60,
    price: 2500,
    icon: "lotus",
    detail: "Pressure is tailored to your comfort; mention any areas to avoid.",
  },
  {
    id: "body-scrub-steam",
    name: "Body Scrub, Steam & Aromatherapy",
    category: "spa",
    description: "Polishing exfoliation, warm steam and calming aromatic care.",
    duration: 50,
    price: 1800,
    icon: "lotus",
    detail: "Arrive a few minutes early and allow time to relax afterwards.",
  },
  {
    id: "professional-waxing",
    name: "Professional Waxing — Underarms, Bikini & Brazilian",
    category: "spa",
    description: "Careful, professional hair removal in a private treatment setting.",
    duration: 40,
    price: 1200,
    icon: "sparkle",
    detail: "Message reception to confirm the exact waxing areas for your visit.",
  },
  {
    id: "locs-retouch",
    name: "Natural & Artificial Locs Retouch",
    category: "hair",
    description: "Neat roots and refreshed locs with careful, consistent sectioning.",
    duration: 60,
    price: 800,
    icon: "comb",
    detail: "Timing can vary with loc density and the amount of new growth.",
  },
  {
    id: "artificial-locs-installation",
    name: "Artificial Locs Installation",
    category: "hair",
    description: "A complete loc transformation shaped around your preferred style.",
    duration: 150,
    price: 3000,
    icon: "comb",
    detail: "Confirm length, size and whether hair is supplied when you book.",
  },
  {
    id: "braids-twists-curls",
    name: "Braids, Twists & Italian Curls",
    category: "hair",
    description: "Expressive protective styling with a neat, polished finish.",
    duration: 120,
    price: 2000,
    icon: "comb",
    detail: "Share your style reference and confirm extension requirements in chat.",
  },
  {
    id: "lace-wig-installation",
    name: "Lace Wig Installation & Styling",
    category: "hair",
    description: "Secure lace placement and considered styling for your occasion.",
    duration: 90,
    price: 1500,
    icon: "sparkle",
    detail: "Bring your wig; reception can confirm any preparation needed beforehand.",
  },
  {
    id: "executive-haircut-fade",
    name: "Executive Haircut & Skin Fade",
    category: "barber",
    description: "A precise consultation, sharp fade and clean finishing details.",
    duration: 35,
    price: 400,
    icon: "shears",
    detail: "Bring a reference if you are changing your usual cut or fade height.",
  },
  {
    id: "hair-color-razor-shave",
    name: "Hair Color & Clean Razor Shave",
    category: "barber",
    description: "Refreshed colour paired with a smooth, meticulous razor finish.",
    duration: 30,
    price: 500,
    icon: "shears",
    detail: "Mention your desired colour so the barber can prepare for your visit.",
  },
];

export const combos: Combo[] = [
  {
    id: "tips-pedicure-duo",
    name: "Tips & Gel + Full Pedicure Duo",
    badge: "MOST POPULAR",
    description: "A polished hand-to-toe appointment with two signature treatments.",
    includes: ["Nail Tips & Gel Polish", "Full Spa Pedicure"],
    price: 1900,
    duration: 110,
    icon: "nail",
  },
  {
    id: "new-year-spa-reset",
    name: "New Year Full Spa Reset",
    badge: "BEST VALUE",
    description: "An unhurried top-to-toe reset for skin, body and busy minds.",
    includes: ["Nivea Facial", "Full Body Scrub & Steam", "Aromatherapy Massage"],
    price: 4200,
    duration: 155,
    icon: "lotus",
  },
  {
    id: "his-hers-refresh",
    name: "His & Hers Fresh Refresh",
    badge: "TRENDING",
    description: "A fresh cut and glossy nails, planned together in one easy chat.",
    includes: ["Executive Barber Fade & Color", "Tips & Gel Manicure"],
    price: 1350,
    duration: 95,
    icon: "shears",
  },
];

export const WHATSAPP_NUMBER = "254140777666";
export const PHONE_DISPLAY = "0140 777 666";
export const PHONE_TEL = "+254140777666";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function serviceBookingMessage(service: Service) {
  return `Hi Kilindini Spa, I'd like to book ${service.name} (KES ${service.price.toLocaleString("en-KE")}). What time is open today?`;
}

export function comboBookingMessage(combo: Combo) {
  return `Hi Kilindini Spa, I'd like to book the ${combo.name} combo (KES ${combo.price.toLocaleString("en-KE")}). It includes ${combo.includes.join(", ")}. What time is open today?`;
}

export function formatKes(value: number) {
  return value.toLocaleString("en-KE");
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} mins`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return remaining ? `${hours}h ${remaining}m` : `${hours}h`;
}

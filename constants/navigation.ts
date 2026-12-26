import type { ContactDetail, NavItem } from "@/types";

export const SITE_CONFIG = {
  name: "AirPods Studio",
  description: "Modern Next.js App Router storefront for AirPods Studio.",
};

export const MAIN_NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

export const CONTACT_DETAILS: ContactDetail[] = [
  { label: "Email", value: "hello@airpods-studio.example" },
  { label: "Phone", value: "+91 98765 43210" },
  { label: "Address", value: "Surat, Gujarat, India" },
  { label: "Hours", value: "Mon – Sat, 10:00 AM – 7:00 PM" },
];

export interface NavItem {
  label: string;
  href: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  accent: string;
  image?: string;
}

export interface ContactDetail {
  label: string;
  value: string;
}

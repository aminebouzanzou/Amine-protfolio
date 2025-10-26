
export interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  slug: string;
  section: string;
  order: number;
  visible: boolean;
  logo: string; // base64 data URL
  open_in_new_tab: boolean;
  isFeatured?: boolean;
}

export interface ThemeSettings {
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  contactEmail: string;
  accentColor: string;
  fontFamily: string;
  particles: boolean;
  heroObject: boolean;
}

export interface Content {
  links: LinkItem[];
  theme: ThemeSettings;
}

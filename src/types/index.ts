export interface SiteConfig {
  title: string;
  subtitle: string;
  description: string;
  locale: string;
}

export interface ArtistInfo {
  name: string;
  shortName: string;
  title: string;
  location: string;
  profileImage?: string;
  bio: string;
  statement: string;
  extendedBio?: string;
  featuredWorlds?: string[];
}

export interface ContactInfo {
  email: string;
  phone?: string;
  location: string;
}

export interface SocialLinks {
  instagram?: string;
  youtube?: string;
  vimeo?: string;
  behance?: string;
  tiktok?: string;
  letterboxd?: string;
  linkedin?: string;
}

export interface CVConfig {
  enabled: boolean;
  url: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export type ProjectCategory =
  | "audiovisuales"
  | "arte-diseno"
  | "exposiciones"
  | "otros";

export type ProjectType = "gallery" | "video" | "document" | "mixed" | "image" | "world";

export type VideoProvider = "youtube" | "vimeo" | "direct";

export interface GalleryItem {
  src: string;
  title?: string;
  caption?: string;
}

export interface VideoConfig {
  provider: VideoProvider;
  url: string;
  poster?: string;
  duration?: string;
  credits?: string;
}

export interface GalleryConfig {
  items: GalleryItem[];
}

export interface ImageConfig {
  src: string;
  caption?: string;
}

export interface DocumentConfig {
  pdf: {
    url: string;
    download: boolean;
  };
  flipbook?: {
    enabled: boolean;
    pages: string[];
  };
}

export type MixedAsset =
  | { type: "image"; src: string; title?: string; caption?: string }
  | { type: "gallery"; items: GalleryItem[] }
  | { type: "video"; provider: VideoProvider; url: string; poster?: string }
  | { type: "pdf"; url: string; title?: string; download?: boolean };

export interface MixedConfig {
  assets: MixedAsset[];
}


export interface WorldSocialProfile {
  id: string;
  platform: "TikTok" | "Instagram" | "YouTube";
  url: string;
  handle?: string;
  followers?: string;
  likes?: string;
  embed?: "tiktok" | "none";
}

export interface WorldConfig {
  tagline: string;
  theme: string;
  tone: string;
  colors: [string, string, string]; 
  social?: WorldSocialProfile[];
}


export interface Project {
  id: string;
  type: ProjectType;
  featured: boolean;
  title: string;
  category: ProjectCategory;
  year: string;
  description: string;
  tags: string[];
  cover?: string;
  video?: VideoConfig;
  gallery?: GalleryConfig;
  image?: ImageConfig;
  document?: DocumentConfig;
  mixed?: MixedConfig;
  world?: WorldConfig;     
}

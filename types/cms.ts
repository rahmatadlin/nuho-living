export type SanityImage = {
  _type: "image";
  asset?: { _ref: string; _type: "reference" };
  alt?: string;
  url?: string;
};

export type LinkField = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type HeroSlide = {
  _key: string;
  image: SanityImage;
};

export type HeroContent = {
  title: string;
  subtitle: string;
  primaryCta: LinkField;
  secondaryCta?: LinkField;
  slides: HeroSlide[];
};

export type AboutIntroContent = {
  heading: string;
  body: string;
  image: SanityImage;
  cta?: LinkField;
};

export type RoomType = {
  _key: string;
  name: string;
  description?: string;
  image: SanityImage;
  cta?: LinkField;
};

export type RoomPreviewContent = {
  sectionTitle: string;
  rooms: RoomType[];
};

export type ExperienceCard = {
  _key: string;
  title: string;
  body: string;
  icon: "temple" | "concierge" | "activity";
};

export type ExperienceContent = {
  heading: string;
  body: string;
  cta?: LinkField;
  cards: ExperienceCard[];
};

export type DiscoverCard = {
  _key: string;
  title: string;
  description: string;
  image: SanityImage;
};

export type DiscoverBinginContent = {
  heading: string;
  items: DiscoverCard[];
};

export type StoryCard = {
  _key: string;
  date: string;
  title: string;
  excerpt: string;
  image: SanityImage;
  cta?: LinkField;
};

export type StoriesGuidesContent = {
  heading: string;
  stories: StoryCard[];
  viewAllCta?: LinkField;
};

export type PropertyCard = {
  _key: string;
  name: string;
  description: string;
  image: SanityImage;
  logo?: SanityImage;
  logoBg?: string;
  cta?: LinkField;
};

export type PropertiesContent = {
  heading: string;
  properties: PropertyCard[];
};

export type CtaBannerContent = {
  title: string;
  subtitle?: string;
  backgroundImage: SanityImage;
  primaryCta?: LinkField;
  secondaryCta?: LinkField;
};

export type SocialLink = {
  _key: string;
  platform: string;
  href: string;
  icon: "instagram" | "whatsapp" | "google";
};

export type FooterContent = {
  address: string;
  phone?: string;
  email?: string;
  copyright: string;
  navLinks: NavItem[];
  socials: SocialLink[];
};

export type SiteSettings = {
  siteTitle: string;
  logoLabel: string;
  nav: NavItem[];
  headerCta?: LinkField;
};

export type LandingPageDocument = {
  _id: string;
  _type: "landingPage";
  settings: SiteSettings;
  hero: HeroContent;
  aboutIntro: AboutIntroContent;
  roomPreview: RoomPreviewContent;
  experience: ExperienceContent;
  discoverBingin: DiscoverBinginContent;
  storiesGuides: StoriesGuidesContent;
  properties: PropertiesContent;
  ctaBanner: CtaBannerContent;
  footer: FooterContent;
};

export interface BrandSocials {
  instagram: string;
  instagramHandle: string;
  facebook: string;
  facebookLabel: string;
  studioInstagram: string;
}

export interface Brand {
  name: string;
  fullName: string;
  location: string;
  origin: string;
  role: string;
  years: string;
  email: string;
  phone: string;
  portrait: string;
  languages: string[];
  socials: BrandSocials;
}

export interface MediaSlot {
  poster: string;
  video: string;
}

export interface CraftSlot extends MediaSlot {
  label: string;
}

export interface MediaSlots {
  foreword: MediaSlot;
  craft: CraftSlot[];
}

export interface EducationItem {
  period: string;
  role: string;
  description: string;
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  coverA: string;
  coverB: string;
}

export interface PracticeItem {
  org: string;
  period: string;
  role: string;
  location: string;
}

export interface ArchiveCredit {
  year: string;
  title: string;
  role: string;
  venue: string;
}

export interface AwardItem {
  year: string;
  title: string;
  description: string;
}

export interface ExhibitionItem {
  slug: string;
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  coverA: string;
  coverB: string;
}

export interface PortfolioData {
  brand: Brand;
  shortBio: string;
  foreword: string;
  footerBio: string;
  mediaSlots: MediaSlots;
  education: EducationItem[];
  projects: ProjectItem[];
  practice: PracticeItem[];
  selectedArchive: ArchiveCredit[];
  awards: AwardItem[];
  exhibitions: ExhibitionItem[];
}

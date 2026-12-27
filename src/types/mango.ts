export interface CustomSection {
  id: string;
  title: string;
  content: string;
  order: number;
}

export interface MangoVariety {
  id?: string;
  varietyName: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  mainImageUrl: string;
  galleryImages: string[];
  origin: string;
  taste: string;
  colour: string;
  texture: string;
  season: string;
  characteristics: string;
  specialFeatures: string;
  customSections: CustomSection[];
  isPublished: boolean;
  brixSweetness?: number;
  scientificName?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface WebsiteContent {
  id?: string;
  sectionName: string;
  heading: string;
  description: string;
  imageUrl?: string;
  updatedAt?: string;
}

export interface InstagramPhotoItem {
  id: string;
  imageUrl: string;
  videoUrl?: string;
  mediaType?: 'image' | 'video';
  caption?: string;
  postUrl?: string;
}

export interface AdminSettings {
  id?: string;
  adminUid?: string;
  adminEmail?: string;
  websiteName: string;
  tagline?: string;
  contactDetails?: {
    email: string;
    phone: string;
    address: string;
    visitingHours: string;
    coordinates?: string;
    googleMapsUrl?: string;
    ratingSummary?: string;
    farmingHighlights?: string;
    amenitiesSummary?: string;
    justdialUrl?: string;
  };
  socialLinks?: {
    instagram?: string;
    instagramHandle?: string;
    instagramBio?: string;
    instagramPostUrls?: string[];
    instagramPhotos?: InstagramPhotoItem[];
    facebook?: string;
    youtube?: string;
  };
  profileInfo?: {
    curatorName?: string;
    curatorTitle?: string;
    curatorBio?: string;
    establishedYear?: string;
  };
  updatedAt?: string;
}

export interface AuthorizedAdmin {
  id?: string;
  email: string;
  displayName?: string;
  role: string;
  loginMethod?: 'Google' | 'Email & Password' | 'Both';
  addedBy?: string;
  createdAt?: string;
}

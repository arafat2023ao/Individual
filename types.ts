
export interface BusinessProfile {
  name: string;
  title: string;
  about: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  businessName: string;
  experience: string;
  skills: string[];
  socialLinks: {
    facebook?: string;
    linkedin?: string;
    twitter?: string;
    whatsapp?: string;
    telegram?: string;
    instagram?: string;
  };
  profileImage: string;
  coverImage: string;
}

export type ViewMode = 'edit' | 'preview';

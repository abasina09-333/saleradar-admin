export interface Brand {
  id: string;
  name: string;
  slug: string;
  tagline?: string;
  description?: string;
  logo: string;
  coverImage?: string;
  websiteUrl: string;
  instagramUrl?: string;
  categories: string;
  status: 'Active' | 'Inactive';
  isVerified: boolean;
  followersCount: number;
  sales?: Sale[];
  createdAt?: string;
}

export interface Sale {
  id: string;
  brandId: string;
  brand?: {
    id: string;
    name: string;
    logo: string;
    isVerified?: boolean;
  };
  title: string;
  description?: string;
  discountPercentage: number;
  discountTag: string;
  categoryTags: string;
  primaryCategory: string;
  image: string;
  startDate: string;
  endDate: string;
  officialUrl: string;
  promoCode?: string;
  status: 'Active' | 'Upcoming' | 'Ended' | 'Draft';
  inStoreAndOnline?: boolean;
  popularScore?: number;
  createdAt?: string;
}

export interface EventItem {
  id: string;
  brandId: string;
  brand?: {
    id: string;
    name: string;
    logo: string;
  };
  title: string;
  type: 'Sale' | 'New Collection' | 'Launch' | 'Flash Sale' | 'Festival Sale' | 'Store Opening' | 'Special Event';
  discountOrInfo: string;
  eventDate: string;
  day: number;
  month: number;
  year: number;
  officialUrl?: string;
  category: string;
  createdAt?: string;
}

export interface NotificationRecord {
  id: string;
  title: string;
  message: string;
  type: string;
  audience: string;
  brandName?: string;
  sentCount: number;
  createdAt: string;
}

export interface DashboardStats {
  brands: number;
  actualBrands: number;
  activeSales: number;
  actualActiveSales: number;
  upcomingSales: number;
  actualUpcomingSales: number;
  users: number;
  notifications: number;
}


export interface ProgramUpdate {
  id: string;
  date: string;
  title: string;
  description: string;
}

export interface DonationLog {
  id: string;
  donorName: string;
  amount: number;
  date: string;
  message?: string;
}

export interface Organization {
  id: string;
  name: string;
  logo: string;
  description: string;
  rating: number;
  verifiedStatus: boolean;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  category: 'Zakat' | 'Sedekah' | 'Wakaf' | 'Emergency';
  targetAmount: number;
  collectedAmount: number;
  donorsCount: number;
  imageUrl: string;
  organizationId: string;
  daysLeft: number;
  isVerified: boolean;
  updates: ProgramUpdate[];
  donations: DonationLog[];
}

export interface Testimonial {
  id: string;
  name: string;
  content: string;
  role: string;
  avatar: string;
}

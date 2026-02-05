
import { Program, Organization, Testimonial } from './types';

export const CONTACT_WA = "085748328381";
export const ADMIN_PASSWORD = "admin123"; // Password sederhana untuk demo

export const ORGANIZATIONS: Organization[] = [
  {
    id: 'org1',
    name: 'Dompet Peduli Ummat',
    logo: 'https://picsum.photos/seed/org1/100/100',
    description: 'Lembaga zakat nasional yang berfokus pada pemberdayaan ekonomi masyarakat miskin.',
    rating: 4.9,
    verifiedStatus: true
  },
  {
    id: 'org2',
    name: 'Yayasan Berbagi Berkah',
    logo: 'https://picsum.photos/seed/org2/100/100',
    description: 'Berfokus pada penyediaan air bersih dan fasilitas kesehatan di pelosok desa.',
    rating: 4.8,
    verifiedStatus: true
  }
];

export const INITIAL_PROGRAMS: Program[] = [
  {
    id: 'p1',
    title: 'Wakaf Masjid Pelosok Aceh',
    description: 'Bantu pembangunan kembali masjid-masjid di pelosok Aceh yang terdampak bencana dan sudah tidak layak huni agar saudara kita bisa beribadah dengan nyaman.',
    category: 'Wakaf',
    targetAmount: 750000000,
    collectedAmount: 125000000,
    donorsCount: 432,
    imageUrl: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=800',
    organizationId: 'org2',
    daysLeft: 60,
    isVerified: true,
    updates: [],
    donations: []
  },
  {
    id: 'p2',
    title: 'Sedekah Mushaf Al-Quran Pelosok Aceh',
    description: 'Masih banyak TPQ di pelosok Aceh yang kekurangan Mushaf Al-Quran yang layak. Mari alirkan pahala jariyah dengan sedekah Quran.',
    category: 'Sedekah',
    targetAmount: 25000000,
    collectedAmount: 12000000,
    donorsCount: 156,
    imageUrl: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&q=80&w=800',
    organizationId: 'org1',
    daysLeft: 30,
    isVerified: true,
    updates: [],
    donations: []
  },
  {
    id: 'p3',
    title: 'Wakaf Al-Quran Santri Hafiz Indonesia',
    description: 'Dukung para calon penjaga Al-Quran (Hafiz) di berbagai pesantren pelosok dengan memberikan fasilitas Al-Quran hafalan yang memadai.',
    category: 'Wakaf',
    targetAmount: 100000000,
    collectedAmount: 85000000,
    donorsCount: 2100,
    imageUrl: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=800',
    organizationId: 'org1',
    daysLeft: 12,
    isVerified: true,
    updates: [
      { id: 'u1', date: '2024-03-01', title: 'Penyaluran 500 Mushaf', description: 'Telah disalurkan 500 mushaf Al-Quran ke Pesantren Al-Hafiz di Jawa Barat.' }
    ],
    donations: []
  },
  {
    id: 'p4',
    title: 'Zakat Maal Pemberdayaan Ekonomi Ummat',
    description: 'Bersihkan harta Anda dengan menunaikan Zakat Maal. Dana akan dikelola untuk modal usaha produktif bagi keluarga prasejahtera.',
    category: 'Zakat',
    targetAmount: 500000000,
    collectedAmount: 320000000,
    donorsCount: 890,
    imageUrl: 'https://images.unsplash.com/photo-1584464455792-566f7f6f59c8?auto=format&fit=crop&q=80&w=800',
    organizationId: 'org1',
    daysLeft: 15,
    isVerified: true,
    updates: [],
    donations: []
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'H. Ahmad Subarkah',
    role: 'Donatur Rutin',
    content: 'Alhamdulillah, laporan progresnya sangat transparan. Saya bisa melihat Al-Quran yang saya wakafkan sampai ke tangan santri.',
    avatar: 'https://i.pravatar.cc/150?u=ahmad'
  }
];

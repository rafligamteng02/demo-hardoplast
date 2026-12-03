import type { Localized } from "@/lib/i18n";

export type Stat = {
  value: number;
  suffix: string;
  label: Localized<string>;
};

export const stats: Stat[] = [
  {
    value: 35,
    suffix: "+",
    label: { id: "Tahun pengalaman", en: "Years of experience" },
  },
  {
    value: 70,
    suffix: "+",
    label: { id: "Negara tujuan ekspor", en: "Export destinations" },
  },
  {
    value: 100,
    suffix: "+",
    label: { id: "Pelanggan aktif", en: "Active customers" },
  },
  {
    value: 10,
    suffix: "+",
    label: { id: "Varian produk", en: "Product variants" },
  },
];

export type IconKey =
  | "technology"
  | "quality"
  | "organization"
  | "partnership"
  | "environment"
  | "social"
  | "governance";

export const whyItems: {
  icon: IconKey;
  title: Localized<string>;
  description: Localized<string>;
}[] = [
  {
    icon: "technology",
    title: { id: "Teknologi & SDM", en: "Technology & People" },
    description: {
      id: "Peralatan produksi modern dari Eropa dan Asia didukung tim profesional berpengalaman.",
      en: "Modern production equipment from Europe and Asia, supported by experienced professionals.",
    },
  },
  {
    icon: "quality",
    title: { id: "Kontrol Kualitas", en: "Quality Control" },
    description: {
      id: "Pengawasan kualitas di setiap tahap produksi dengan laboratorium teknologi modern.",
      en: "Quality control at every production stage, backed by a modern technology lab.",
    },
  },
  {
    icon: "organization",
    title: { id: "Organisasi Solid", en: "Solid Organization" },
    description: {
      id: "Prosedur yang jelas, sederhana, dan efisien untuk hasil yang konsisten.",
      en: "Clear, simple, and efficient procedures for consistent results.",
    },
  },
  {
    icon: "partnership",
    title: { id: "Hubungan Jangka Panjang", en: "Long-term Relationships" },
    description: {
      id: "Kami membangun kemitraan yang tumbuh bersama pelanggan dari waktu ke waktu.",
      en: "We build partnerships that grow together with customers over time.",
    },
  },
];

export const processSteps: {
  title: Localized<string>;
  description: Localized<string>;
}[] = [
  {
    title: { id: "Ekstrusi & Benang", en: "Extrusion & Yarn" },
    description: {
      id: "Resin polypropylene diolah menjadi benang berkekuatan tinggi.",
      en: "Polypropylene resin is processed into high-strength yarn.",
    },
  },
  {
    title: { id: "Anyaman", en: "Weaving" },
    description: {
      id: "Benang ditenun menjadi lembaran anyaman yang rapat dan kuat.",
      en: "Yarn is woven into tight, strong fabric sheets.",
    },
  },
  {
    title: { id: "Laminasi & Cetak", en: "Lamination & Printing" },
    description: {
      id: "Laminasi dan cetak presisi untuk perlindungan serta tampilan merek.",
      en: "Precision lamination and printing for protection and brand impact.",
    },
  },
  {
    title: { id: "Potong & Jahit", en: "Cutting & Sewing" },
    description: {
      id: "Pemotongan dan penjahitan sesuai ukuran dan konstruksi pesanan.",
      en: "Cutting and sewing to the ordered size and construction.",
    },
  },
  {
    title: { id: "Kontrol Kualitas", en: "Quality Control" },
    description: {
      id: "Setiap batch diuji untuk kekuatan, akurasi, dan konsistensi.",
      en: "Every batch is tested for strength, accuracy, and consistency.",
    },
  },
  {
    title: { id: "Pengiriman", en: "Delivery" },
    description: {
      id: "Pengemasan dan pengiriman tepat waktu untuk pasar lokal dan ekspor.",
      en: "On-time packing and delivery for local and export markets.",
    },
  },
];

export const values: {
  letter: string;
  title: Localized<string>;
  description: Localized<string>;
}[] = [
  {
    letter: "Ber",
    title: { id: "Bersih", en: "Clean" },
    description: {
      id: "Menjaga kebersihan lingkungan kerja dan produk.",
      en: "Keeping our workplace and products clean.",
    },
  },
  {
    letter: "Di",
    title: { id: "Disiplin", en: "Discipline" },
    description: {
      id: "Konsisten mengikuti prosedur dan standar mutu.",
      en: "Consistently following procedures and quality standards.",
    },
  },
  {
    letter: "Ri",
    title: { id: "Responsif", en: "Responsive" },
    description: {
      id: "Cepat tanggap terhadap kebutuhan pelanggan dan mitra.",
      en: "Quick to respond to customer and partner needs.",
    },
  },
  {
    letter: "Te",
    title: { id: "Team Work", en: "Team Work" },
    description: {
      id: "Bekerja sama lintas tim untuk hasil terbaik.",
      en: "Collaborating across teams for the best results.",
    },
  },
  {
    letter: "Gar",
    title: { id: "Integritas", en: "Integrity" },
    description: {
      id: "Jujur, bertanggung jawab, dan dapat dipercaya.",
      en: "Honest, responsible, and trustworthy.",
    },
  },
];

export const timeline: {
  year: string;
  title: Localized<string>;
  description: Localized<string>;
}[] = [
  {
    year: "1989",
    title: { id: "Perusahaan didirikan", en: "Company founded" },
    description: {
      id: "PT Hardo Soloplast berdiri dengan tujuan menjadi pemimpin industri karung PP.",
      en: "PT Hardo Soloplast is founded with the goal of leading the PP woven bag industry.",
    },
  },
  {
    year: "1992",
    title: { id: "Ekspor pertama ke Eropa", en: "First export to Europe" },
    description: {
      id: "Produk diterima baik berkat kualitas dan pengiriman yang tepat waktu.",
      en: "Products are well received thanks to quality and punctual delivery.",
    },
  },
  {
    year: "2000s",
    title: { id: "Ekspansi global", en: "Global expansion" },
    description: {
      id: "Jangkauan pasar meluas ke Afrika, Amerika, dan Amerika Selatan.",
      en: "Market reach expands to Africa, the Americas, and South America.",
    },
  },
  {
    year: "2023",
    title: { id: "Paramakarya Naker Award", en: "Paramakarya Naker Award" },
    description: {
      id: "Penghargaan atas praktik ketenagakerjaan di ajang Naker Award 2023.",
      en: "Recognition for employment practices at the 2023 Naker Award.",
    },
  },
  {
    year: "2025",
    title: { id: "PROPER Biru", en: "PROPER Blue Rating" },
    description: {
      id: "Pengakuan kinerja lingkungan dari Kementerian Lingkungan Hidup dan Kehutanan.",
      en: "Environmental performance recognition from the Ministry of Environment and Forestry.",
    },
  },
  {
    year: "2026",
    title: { id: "Ekspansi kemasan fleksibel", en: "Flexible packaging expansion" },
    description: {
      id: "Partisipasi CommoPlast 2026 dan pengembangan lini kemasan fleksibel.",
      en: "CommoPlast 2026 participation and growth of the flexible packaging line.",
    },
  },
];

export const testimonials: {
  quote: Localized<string>;
  name: string;
  role: Localized<string>;
}[] = [
  {
    quote: {
      id: "Sudah bertahun-tahun kami menggunakan woven bag dari PT Hardo Soloplast untuk kebutuhan pengemasan produk pertanian. Kualitasnya kokoh, tidak mudah robek, dan tahan lama.",
      en: "We have used PT Hardo Soloplast woven bags for years for our agricultural packaging. They are strong, tear-resistant, and long-lasting.",
    },
    name: "Bapak Andi",
    role: { id: "Supplier Beras", en: "Rice Supplier" },
  },
  {
    quote: {
      id: "Kami beralih ke Ecopack karena ingin lebih ramah lingkungan. Produknya tetap kuat dan tahan air, dengan material yang dapat didaur ulang. Pelanggan kami juga sangat puas.",
      en: "We switched to Ecopack to be more environmentally friendly. It remains strong and water-resistant, with recyclable material. Our customers are very satisfied.",
    },
    name: "CV Green Agro",
    role: { id: "Distributor Pupuk Organik", en: "Organic Fertilizer Distributor" },
  },
  {
    quote: {
      id: "PT Hardo Soloplast bukan hanya menjual produk, tetapi juga memberikan solusi terbaik. Woven bag dan multifilament yarn mereka selalu konsisten, bahkan untuk pesanan dalam jumlah besar.",
      en: "PT Hardo Soloplast does more than sell products — they provide the best solutions. Their woven bags and multifilament yarn are always consistent, even for large orders.",
    },
    name: "PT Maju Jaya",
    role: { id: "Eksportir Kopi", en: "Coffee Exporter" },
  },
];

export const clients: string[] = [
  "Semen Indonesia",
  "Holcim",
  "Bulog",
  "Pupuk Kaltim",
  "Pupuk Kujang",
  "Semen Gresik",
  "Semen Padang",
  "Semen Merdeka",
  "Semen Baturaja",
  "Semen Tonasa",
  "Japfa",
  "Conch",
  "Altra",
  "Duta Kekar",
  "Pradha",
  "Semen Tigaroda",
];

export const awards: {
  title: Localized<string>;
  description: Localized<string>;
  image?: string;
}[] = [
  {
    title: { id: "PROPER Peringkat Biru", en: "PROPER Blue Rating" },
    description: {
      id: "Penghargaan kinerja lingkungan dari Kementerian Lingkungan Hidup dan Kehutanan.",
      en: "Environmental performance award from the Ministry of Environment and Forestry.",
    },
    image: "/images/certs/proper.jpeg",
  },
  {
    title: { id: "TJSP Award — Juara 2", en: "TJSP Award — 2nd Place" },
    description: {
      id: "Kategori Bina Lingkungan pada Tanggung Jawab Sosial Perusahaan.",
      en: "Environmental Development category in Corporate Social Responsibility.",
    },
    image: "/images/news/tjsp.jpg",
  },
  {
    title: { id: "Paramakarya Naker Award 2023", en: "Paramakarya Naker Award 2023" },
    description: {
      id: "Pengakuan atas praktik ketenagakerjaan yang baik.",
      en: "Recognition for strong employment practices.",
    },
    image: "/images/news/paramakarya.jpg",
  },
];

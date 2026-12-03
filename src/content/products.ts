import type { Localized } from "@/lib/i18n";

export type ProductSpec = {
  label: Localized<string>;
  value: Localized<string>;
};

export type Product = {
  slug: string;
  name: Localized<string>;
  category: Localized<string>;
  tagline: Localized<string>;
  description: Localized<string>;
  image: string;
  images?: string[];
  badges: Localized<string[]>;
  features: Localized<string[]>;
  applications: Localized<string[]>;
  specs: ProductSpec[];
};

export const products: Product[] = [
  {
    slug: "woven-bag",
    name: {
      id: "Karung Anyaman PP",
      en: "Woven Bag",
    },
    category: {
      id: "Anyaman & Laminasi",
      en: "Woven & Laminated",
    },
    tagline: {
      id: "Kuat, kaku, dan serbaguna untuk pengemasan industri.",
      en: "Strong, rigid, and versatile for industrial packaging.",
    },
    description: {
      id: "Karung anyaman polypropylene dengan anyaman datar yang kuat dan kaku. Cocok untuk mengemas produk berat seperti semen, pupuk, beras, gula, dan pakan ternak. Tersedia opsi laminasi, cetak custom, dan fitur fungsional sesuai kebutuhan distribusi Anda.",
      en: "Polypropylene woven bags with a strong, rigid flat weave. Ideal for heavy products such as cement, fertilizer, rice, sugar, and animal feed. Available with lamination, custom printing, and functional features to match your distribution needs.",
    },
    image: "/images/products/woven-bag.jpg",
    badges: {
      id: ["Kuat & kaku", "Cetak custom", "Opsi UV"],
      en: ["Strong & rigid", "Custom print", "UV option"],
    },
    features: {
      id: [
        "Anyaman datar dengan daya tahan tinggi",
        "Dapat dicetak hingga 10 warna",
        "Opsi tahan UV dan anti-slip",
        "Tersedia laminasi BOPP untuk tampilan premium",
      ],
      en: [
        "High-strength flat weave construction",
        "Up to 10-color printing",
        "UV resistance and anti-slip options",
        "BOPP lamination available for a premium finish",
      ],
    },
    applications: {
      id: ["Semen", "Pupuk", "Beras", "Gula", "Pakan ternak", "Biji-bijian"],
      en: ["Cement", "Fertilizer", "Rice", "Sugar", "Animal feed", "Grains"],
    },
    specs: [
      {
        label: { id: "Material", en: "Material" },
        value: { id: "Polypropylene (PP)", en: "Polypropylene (PP)" },
      },
      {
        label: { id: "Gramasi", en: "Weight" },
        value: { id: "50–120 g/m²", en: "50–120 gsm" },
      },
      {
        label: { id: "Kapasitas", en: "Capacity" },
        value: { id: "10–100 kg", en: "10–100 kg" },
      },
      {
        label: { id: "Cetak", en: "Printing" },
        value: { id: "1–10 warna", en: "1–10 colors" },
      },
      {
        label: { id: "Finishing", en: "Finishing" },
        value: { id: "Laminasi / non-laminasi", en: "Laminated / non-laminated" },
      },
      {
        label: { id: "MOQ", en: "MOQ" },
        value: { id: "Dapat disesuaikan", en: "Customizable" },
      },
    ],
  },
  {
    slug: "bopp",
    name: {
      id: "Karung Laminasi BOPP",
      en: "BOPP Laminated Bag",
    },
    category: {
      id: "Anyaman & Laminasi",
      en: "Woven & Laminated",
    },
    tagline: {
      id: "Tampilan premium dengan cetakan foto-realistis.",
      en: "Premium appearance with photo-realistic printing.",
    },
    description: {
      id: "Karung anyaman yang dilaminasi film BOPP (Biaxially-Oriented Polypropylene) untuk hasil cetak yang tajam, mengkilap, dan tahan air. Pilihan ideal untuk produk yang membutuhkan daya tarik visual tinggi di titik penjualan, seperti beras premium, kopi, dan produk konsumen.",
      en: "Woven bags laminated with BOPP (Biaxially-Oriented Polypropylene) film for sharp, glossy, water-resistant printing. An ideal choice for products that need strong shelf appeal, such as premium rice, coffee, and consumer goods.",
    },
    image: "/images/products/bopp.jpg",
    badges: {
      id: ["Cetak tajam", "Permukaan glossy", "Tahan air"],
      en: ["Sharp print", "Glossy finish", "Water resistant"],
    },
    features: {
      id: [
        "Cetakan hingga 10 warna dengan detail tinggi",
        "Permukaan glossy premium",
        "Tahan air, gores, dan kotoran",
        "Cocok untuk branding ritel dan ekspor",
      ],
      en: [
        "Up to 10-color printing with high detail",
        "Premium glossy surface",
        "Resistant to water, scratches, and dirt",
        "Ideal for retail and export branding",
      ],
    },
    applications: {
      id: ["Beras premium", "Kopi", "Tepung", "Pakan", "Pupuk", "Produk konsumen"],
      en: ["Premium rice", "Coffee", "Flour", "Feed", "Fertilizer", "Consumer goods"],
    },
    specs: [
      {
        label: { id: "Material", en: "Material" },
        value: { id: "PP woven + film BOPP", en: "PP woven + BOPP film" },
      },
      {
        label: { id: "Gramasi", en: "Weight" },
        value: { id: "70–140 g/m²", en: "70–140 gsm" },
      },
      {
        label: { id: "Kapasitas", en: "Capacity" },
        value: { id: "5–50 kg", en: "5–50 kg" },
      },
      {
        label: { id: "Cetak", en: "Printing" },
        value: { id: "Hingga 10 warna", en: "Up to 10 colors" },
      },
      {
        label: { id: "Finishing", en: "Finishing" },
        value: { id: "Glossy / matte", en: "Glossy / matte" },
      },
      {
        label: { id: "MOQ", en: "MOQ" },
        value: { id: "Dapat disesuaikan", en: "Customizable" },
      },
    ],
  },
  {
    slug: "cement-bag",
    name: {
      id: "Karung Semen Ecopack",
      en: "Ecopack Cement Bag",
    },
    category: {
      id: "Konstruksi",
      en: "Construction",
    },
    tagline: {
      id: "Pengganti karung kertas yang kuat dan efisien.",
      en: "A strong and efficient alternative to paper sacks.",
    },
    description: {
      id: "Karung laminasi 1-ply AD*Star Ecopack sebagai substitusi karung kertas konvensional untuk semen dan material bangunan. Dirancang kuat, tahan sobek, dan ramah lingkungan untuk mendukung operasional modern.",
      en: "A 1-ply AD*Star Ecopack laminated bag that substitutes conventional paper sacks for cement and construction materials. Engineered for strength, tear resistance, and environmental responsibility to support modern operations.",
    },
    image: "/images/products/cement-bag.jpg",
    badges: {
      id: ["1-ply laminasi", "Ramah lingkungan", "Tahan sobek"],
      en: ["1-ply laminated", "Eco-friendly", "Tear resistant"],
    },
    features: {
      id: [
        "Konstruksi 1-ply laminasi yang ringan namun kuat",
        "Material dapat didaur ulang",
        "Tahan sobek, bocor, dan kelembapan",
        "Efisien untuk lini pengemasan otomatis",
      ],
      en: [
        "Lightweight yet strong 1-ply laminated construction",
        "Recyclable materials",
        "Resistant to tears, leaks, and moisture",
        "Efficient for automated packaging lines",
      ],
    },
    applications: {
      id: ["Semen", "Mortar", "Plester", "Material bangunan"],
      en: ["Cement", "Mortar", "Plaster", "Construction materials"],
    },
    specs: [
      {
        label: { id: "Material", en: "Material" },
        value: { id: "PP woven + laminasi", en: "PP woven + lamination" },
      },
      {
        label: { id: "Konstruksi", en: "Construction" },
        value: { id: "1-ply", en: "1-ply" },
      },
      {
        label: { id: "Kapasitas", en: "Capacity" },
        value: { id: "25–50 kg", en: "25–50 kg" },
      },
      {
        label: { id: "Cetak", en: "Printing" },
        value: { id: "Kustom", en: "Custom" },
      },
      {
        label: { id: "Fitur", en: "Features" },
        value: { id: "Recyclable, tear resistant", en: "Recyclable, tear resistant" },
      },
      {
        label: { id: "MOQ", en: "MOQ" },
        value: { id: "Dapat disesuaikan", en: "Customizable" },
      },
    ],
  },
  {
    slug: "flexible-packaging",
    name: {
      id: "Kemasan Fleksibel",
      en: "Flexible Packaging",
    },
    category: {
      id: "Kemasan Fleksibel",
      en: "Flexible Packaging",
    },
    tagline: {
      id: "Pouch, sachet, dan roll dengan perlindungan optimal.",
      en: "Pouches, sachets, and rolls with optimal protection.",
    },
    description: {
      id: "Solusi kemasan fleksibel multi-layer untuk melindungi produk dari kelembapan, oksigen, dan kontaminasi. Tersedia dalam format standing pouch, sachet, pillow bag, roll, hingga lid cup dengan opsi zipper dan mudah sobek.",
      en: "Multi-layer flexible packaging solutions that protect products from moisture, oxygen, and contamination. Available as standing pouches, sachets, pillow bags, rolls, and lid cups with zipper and easy-tear options.",
    },
    image: "/images/products/flexible-packaging.jpg",
    badges: {
      id: ["Barrier tinggi", "Cetak 9 warna", "Zipper & mudah sobek"],
      en: ["High barrier", "9-color print", "Zipper & easy tear"],
    },
    features: {
      id: [
        "Standing pouch, sachet, pillow bag, roll, dan lid cup",
        "Barrier terhadap uap air dan oksigen",
        "Cetak hingga 9 warna dengan akurasi tinggi",
        "Opsi zipper, handle, dan easy tear",
      ],
      en: [
        "Standing pouch, sachet, pillow bag, roll, and lid cup",
        "Barrier against moisture and oxygen",
        "Up to 9-color printing with high accuracy",
        "Zipper, handle, and easy-tear options",
      ],
    },
    applications: {
      id: ["Makanan & minuman", "Kopi", "Bumbu", "Perawatan pribadi", "Farmasi", "Produk konsumen"],
      en: ["Food & beverage", "Coffee", "Seasoning", "Personal care", "Pharma", "FMCG"],
    },
    specs: [
      {
        label: { id: "Struktur", en: "Structure" },
        value: { id: "Multi-layer film", en: "Multi-layer film" },
      },
      {
        label: { id: "Format", en: "Format" },
        value: {
          id: "Pouch, sachet, roll, lid cup",
          en: "Pouch, sachet, roll, lid cup",
        },
      },
      {
        label: { id: "Cetak", en: "Printing" },
        value: { id: "Hingga 9 warna", en: "Up to 9 colors" },
      },
      {
        label: { id: "Fitur", en: "Features" },
        value: {
          id: "Zipper, mudah sobek, handle",
          en: "Zipper, easy tear, handle",
        },
      },
      {
        label: { id: "Barrier", en: "Barrier" },
        value: { id: "Uap air & oksigen", en: "Moisture & oxygen" },
      },
      {
        label: { id: "MOQ", en: "MOQ" },
        value: { id: "Dapat disesuaikan", en: "Customizable" },
      },
    ],
  },
  {
    slug: "multifilament-yarn",
    name: {
      id: "Benang Multifilament",
      en: "Multifilament Yarn",
    },
    category: {
      id: "Benang",
      en: "Yarn",
    },
    tagline: {
      id: "Benang kuat dengan pilihan warna yang luas.",
      en: "Strong yarn with a wide color range.",
    },
    description: {
      id: "Benang multifilament polypropylene dengan kombinasi kekuatan, fleksibilitas, dan ketahanan terhadap bahan kimia, kelembapan, serta sinar UV. Tersedia dalam berbagai warna untuk aplikasi fungsional maupun estetika.",
      en: "Polypropylene multifilament yarn combining strength, flexibility, and resistance to chemicals, moisture, and UV light. Available in a wide range of colors for functional and aesthetic applications.",
    },
    image: "/images/products/multifilament-yarn.jpg",
    badges: {
      id: ["Kuat tarik tinggi", "Warna beragam", "Tahan UV"],
      en: ["High tensile", "Wide color range", "UV resistant"],
    },
    features: {
      id: [
        "Kekuatan tarik tinggi dan stabil",
        "Palet warna yang luas",
        "Tahan bahan kimia, kelembapan, dan UV",
        "Cocok untuk aplikasi tekstil hingga marine",
      ],
      en: [
        "High and consistent tensile strength",
        "Wide color palette",
        "Resistant to chemicals, moisture, and UV",
        "Suitable for textile to marine applications",
      ],
    },
    applications: {
      id: ["Tekstil", "Tali & jaring", "Kelautan", "Industri", "Pertanian"],
      en: ["Textiles", "Ropes & nets", "Marine", "Industrial", "Agriculture"],
    },
    specs: [
      {
        label: { id: "Material", en: "Material" },
        value: { id: "Polypropylene", en: "Polypropylene" },
      },
      {
        label: { id: "Warna", en: "Colors" },
        value: { id: "Beragam / custom", en: "Wide range / custom" },
      },
      {
        label: { id: "Ketahanan", en: "Resistance" },
        value: { id: "Kimia, UV, kelembapan", en: "Chemical, UV, moisture" },
      },
      {
        label: { id: "Aplikasi", en: "Applications" },
        value: {
          id: "Tekstil, tali, jaring",
          en: "Textile, ropes, nets",
        },
      },
      {
        label: { id: "Kemasan", en: "Packaging" },
        value: { id: "Spool / cone", en: "Spool / cone" },
      },
      {
        label: { id: "MOQ", en: "MOQ" },
        value: { id: "Dapat disesuaikan", en: "Customizable" },
      },
    ],
  },
  {
    slug: "transparent-bag",
    name: {
      id: "Karung Transparan",
      en: "Transparent Bag",
    },
    category: {
      id: "Anyaman & Laminasi",
      en: "Woven & Laminated",
    },
    tagline: {
      id: "Bening, kuat, dan menarik untuk produk Anda.",
      en: "Clear, strong, and attractive for your products.",
    },
    description: {
      id: "Karung plastik transparan dengan merek Kepala Singa dan Konco T4ni Indonesia (KTI). Diproduksi dengan material berkualitas dan mesin berteknologi tinggi, dengan ciri khas kuat, kaku, kencang, bening, dan anyaman datar.",
      en: "Transparent plastic bags under the Kepala Singa and Konco T4ni Indonesia (KTI) brands. Manufactured with quality materials and high-technology machines, known for being strong, rigid, tight, clear, and flat-woven.",
    },
    image: "/images/products/transparent-bag.jpg",
    badges: {
      id: ["Bening", "Anyaman datar", "Merek terpercaya"],
      en: ["Clear", "Flat weave", "Trusted brands"],
    },
    features: {
      id: [
        "Tampilan bening dengan anyaman datar",
        "Kuat, kaku, dan kencang",
        "Dapat dicetak sesuai kebutuhan",
        "Tersedia dalam merek Kepala Singa dan KTI",
      ],
      en: [
        "Clear appearance with flat weave",
        "Strong, rigid, and tight",
        "Printable to your requirements",
        "Available under Kepala Singa and KTI brands",
      ],
    },
    applications: {
      id: ["Beras", "Gula", "Biji-bijian", "Buah", "Hasil pertanian"],
      en: ["Rice", "Sugar", "Grains", "Fruit", "Agricultural produce"],
    },
    specs: [
      {
        label: { id: "Material", en: "Material" },
        value: { id: "PP transparan", en: "Transparent PP" },
      },
      {
        label: { id: "Merek", en: "Brands" },
        value: { id: "Kepala Singa, KTI", en: "Kepala Singa, KTI" },
      },
      {
        label: { id: "Kapasitas", en: "Capacity" },
        value: { id: "10–50 kg", en: "10–50 kg" },
      },
      {
        label: { id: "Cetak", en: "Printing" },
        value: { id: "Kustom", en: "Custom" },
      },
      {
        label: { id: "Karakter", en: "Character" },
        value: { id: "Bening, kuat, kaku", en: "Clear, strong, rigid" },
      },
      {
        label: { id: "MOQ", en: "MOQ" },
        value: { id: "Dapat disesuaikan", en: "Customizable" },
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3): Product[] {
  return products.filter((product) => product.slug !== slug).slice(0, limit);
}

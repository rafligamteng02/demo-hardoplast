import type { Localized } from "@/lib/i18n";

export type NewsArticle = {
  slug: string;
  title: Localized<string>;
  excerpt: Localized<string>;
  category: Localized<string>;
  date: string;
  image: string;
  content: Localized<string[]>;
};

export const news: NewsArticle[] = [
  {
    slug: "commoplast-2026",
    title: {
      id: "Hardo Soloplast Perkuat Wawasan Industri melalui CommoPlast 2026",
      en: "Hardo Soloplast Strengthens Industry Insights Through CommoPlast 2026",
    },
    excerpt: {
      id: "Partisipasi dalam forum industri untuk memantau tren material, regulasi, dan kebutuhan pasar global.",
      en: "Participation in an industry forum to track material trends, regulations, and global market needs.",
    },
    category: { id: "Berita", en: "News" },
    date: "2026-06-17",
    image: "/images/news/commoplast.jpg",
    content: {
      id: [
        "PT Hardo Soloplast berpartisipasi dalam Forum CommoPlast 2026 sebagai bagian dari upaya perusahaan memperkuat wawasan industri. Forum ini mempertemukan pelaku manufaktur, pemasok material, dan mitra dagang untuk membahas perkembangan pasar polypropylene serta tantangan rantai pasok global.",
        "Melalui partisipasi ini, tim kami memperoleh pembaruan mengenai tren material, arah regulasi, dan kebutuhan pelanggan di berbagai wilayah ekspor. Informasi tersebut menjadi masukan berharga untuk pengembangan produk dan perencanaan kapasitas produksi ke depan.",
        "Komitmen untuk terus belajar dan beradaptasi menjadi bagian dari cara kami menjaga kualitas dan relevansi di pasar internasional. Kami percaya bahwa kemitraan yang kuat dibangun di atas pemahaman yang mendalam terhadap kebutuhan industri.",
      ],
      en: [
        "PT Hardo Soloplast participated in the CommoPlast 2026 Forum as part of the company's effort to strengthen its industry insight. The forum brought together manufacturers, material suppliers, and trading partners to discuss polypropylene market developments and global supply chain challenges.",
        "Through this participation, our team gained updates on material trends, regulatory direction, and customer needs across export regions. This information provides valuable input for product development and future production capacity planning.",
        "A commitment to continuous learning and adaptation is part of how we maintain quality and relevance in international markets. We believe strong partnerships are built on a deep understanding of industry needs.",
      ],
    },
  },
  {
    slug: "tjsp-award",
    title: {
      id: "PT Hardo Soloplast Raih Juara 2 Kategori Bina Lingkungan pada TJSP Award",
      en: "PT Hardo Soloplast Wins 2nd Place in Environmental Category at TJSP Award",
    },
    excerpt: {
      id: "Pengakuan atas kontribusi perusahaan dalam program tanggung jawab sosial dan pembinaan lingkungan.",
      en: "Recognition of the company's contribution to social responsibility and environmental development programs.",
    },
    category: { id: "Berita", en: "News" },
    date: "2025-04-14",
    image: "/images/news/tjsp.jpg",
    content: {
      id: [
        "PT Hardo Soloplast meraih Juara 2 dalam Kategori Bina Lingkungan pada TJSP (Tanggung Jawab Sosial Perusahaan) Award. Penghargaan ini menjadi pengakuan atas program-program perusahaan yang berfokus pada lingkungan dan masyarakat sekitar.",
        "Program yang dijalankan mencakup pengelolaan lingkungan, keterlibatan komunitas, serta upaya meningkatkan kesadaran akan praktik yang lebih bertanggung jawab. Kami percaya bahwa keberlanjutan bukan hanya tentang proses produksi, tetapi juga tentang dampak yang kita tinggalkan bagi masyarakat.",
        "Penghargaan ini memotivasi kami untuk terus mengembangkan inisiatif yang memberi nilai nyata, baik bagi lingkungan maupun komunitas di sekitar area operasional.",
      ],
      en: [
        "PT Hardo Soloplast won 2nd Place in the Environmental Development category at the TJSP (Corporate Social Responsibility) Award. The award recognizes the company's programs focused on the environment and surrounding communities.",
        "The programs include environmental management, community engagement, and efforts to raise awareness of more responsible practices. We believe sustainability is not only about production processes, but also about the impact we leave on society.",
        "This recognition motivates us to continue developing initiatives that create real value for both the environment and the communities around our operations.",
      ],
    },
  },
  {
    slug: "paramakarya-2023",
    title: {
      id: "PT Hardo Soloplast Raih Penghargaan Paramakarya di Naker Award 2023",
      en: "PT Hardo Soloplast Receives Paramakarya Award at the 2023 Naker Award",
    },
    excerpt: {
      id: "Penghargaan atas komitmen dalam praktik ketenagakerjaan dan pengembangan sumber daya manusia.",
      en: "An award for commitment to employment practices and human resource development.",
    },
    category: { id: "Berita", en: "News" },
    date: "2023-12-01",
    image: "/images/news/paramakarya.jpg",
    content: {
      id: [
        "PT Hardo Soloplast menerima Penghargaan Paramakarya pada ajang Naker Award 2023. Penghargaan ini diberikan sebagai bentuk pengakuan atas komitmen perusahaan dalam menerapkan praktik ketenagakerjaan yang baik dan mengembangkan sumber daya manusia.",
        "Bagi kami, karyawan adalah fondasi kualitas. Teknologi terbaik tidak akan memberikan hasil optimal tanpa tim yang terlatih, aman, dan termotivasi. Karena itu, pengembangan kompetensi dan keselamatan kerja menjadi prioritas yang berkelanjutan.",
        "Penghargaan ini menjadi penyemangat untuk terus menciptakan lingkungan kerja yang sehat, inklusif, dan produktif bagi seluruh tim Hardo Soloplast.",
      ],
      en: [
        "PT Hardo Soloplast received the Paramakarya Award at the 2023 Naker Award. The award recognizes the company's commitment to strong employment practices and human resource development.",
        "For us, people are the foundation of quality. The best technology will not deliver optimal results without a trained, safe, and motivated team. Competency development and occupational safety therefore remain ongoing priorities.",
        "This recognition encourages us to continue building a healthy, inclusive, and productive work environment for the entire Hardo Soloplast team.",
      ],
    },
  },
];

export function getArticle(slug: string): NewsArticle | undefined {
  return news.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, limit = 2): NewsArticle[] {
  return news.filter((article) => article.slug !== slug).slice(0, limit);
}

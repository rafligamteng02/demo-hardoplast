export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hardo-soloplast-demo.vercel.app",
  name: "PT Hardo Soloplast",
  shortName: "Hardo Soloplast",
  legalName: "PT Hardo Soloplast",
  founded: 1989,
  description:
    "Produsen karung anyaman polypropylene, BOPP, dan kemasan fleksibel berkualitas ekspor sejak 1989.",
  address: {
    street: "Jl. Raya Palur Km. 8, Desa Jetis",
    district: "Kec. Jaten",
    city: "Kab. Karanganyar",
    region: "Jawa Tengah",
    postalCode: "57771",
    country: "ID",
    full: "Jl. Raya Palur Km. 8, Desa Jetis, Kec. Jaten, Kab. Karanganyar 57771, Surakarta, Indonesia",
  },
  phone: "+62 271 825050",
  phoneHref: "+62271825050",
  whatsapp: "6282327338696",
  whatsappDisplay: "082 327 338 696",
  emails: {
    marketing: "marketing@hardosoloplast.com",
    import: "import@hardosoloplast.com",
    purchasing: "purchasing@hardosoloplast.com",
    hrd: "hrd@hardosoloplast.com",
  },
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61564759427435",
    instagram: "https://www.instagram.com/hardo.soloplast",
  },
  mapEmbed:
    "https://www.google.com/maps?q=PT%20Hardo%20Soloplast%20Jl.%20Raya%20Palur%20Km.8%20Jaten%20Karanganyar&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=PT+Hardo+Soloplast+Jl.+Raya+Palur+Km.8+Jaten+Karanganyar",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

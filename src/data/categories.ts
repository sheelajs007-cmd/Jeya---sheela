import type { BasePhotoKey, SareeCategoryInfo, SareeColorVariant } from "../types/saree";

export const HERO_IMAGE_SRC = "/src/assets/images/hero_peacock_silk_1798205858369.jpg";

export const BASE_IMAGES: Record<BasePhotoKey, string> = {
  banarasi: "/src/assets/images/saree_banarasi_emerald_1798205858423.jpg",
  kanchipuram: "/src/assets/images/saree_kanchipuram_peacock_1798205857286.jpg",
  softSilk: "/src/assets/images/saree_soft_silk_violet_1798205858809.jpg",
  cotton: "/src/assets/images/saree_cotton_cobalt_1798205859104.jpg",
  designer: "/src/assets/images/saree_designer_teal_1798205862049.jpg",
};

/** Calibrated source hue ranges from the 5 studio photographs */
export const SOURCE_PROFILES: Record<
  BasePhotoKey,
  { sourceHue: number; hueWindow: number; hueFeather: number; minSat: number; maxLight: number; minLight: number }
> = {
  banarasi: {
    sourceHue: 155,
    hueWindow: 28,
    hueFeather: 18,
    minSat: 0.14,
    maxLight: 0.86,
    minLight: 0.05,
  },
  kanchipuram: {
    sourceHue: 196,
    hueWindow: 24,
    hueFeather: 16,
    minSat: 0.15,
    maxLight: 0.86,
    minLight: 0.05,
  },
  softSilk: {
    sourceHue: 272,
    hueWindow: 30,
    hueFeather: 20,
    minSat: 0.14,
    maxLight: 0.88,
    minLight: 0.06,
  },
  cotton: {
    sourceHue: 216,
    hueWindow: 24,
    hueFeather: 16,
    minSat: 0.15,
    maxLight: 0.86,
    minLight: 0.05,
  },
  designer: {
    sourceHue: 178,
    hueWindow: 25,
    hueFeather: 16,
    minSat: 0.13,
    maxLight: 0.86,
    minLight: 0.05,
  },
};

export function makeColorVariant(
  base: BasePhotoKey,
  id: string,
  name: string,
  swatchHex: string,
  opts: {
    isOriginal?: boolean;
    targetHue?: number;
    satScale?: number;
    targetSat?: number;
    satMix?: number;
    lightScale?: number;
  }
): SareeColorVariant {
  const profile = SOURCE_PROFILES[base];
  return {
    id,
    name,
    swatchHex,
    recolor: {
      ...profile,
      targetHue: opts.targetHue ?? profile.sourceHue,
      satScale: opts.satScale ?? 1,
      targetSat: opts.targetSat,
      satMix: opts.satMix ?? 0.5,
      lightScale: opts.lightScale ?? 1,
      isOriginal: opts.isOriginal ?? false,
    },
  };
}

export const SAREE_CATEGORIES: SareeCategoryInfo[] = [
  {
    slug: "silk-sarees",
    name: "Silk Sarees",
    shortName: "Silk",
    route: "/silk-sarees",
    tagline: "Timeless lustrous silk weaves",
    description: "Heirloom silk sarees curated for celebrations, rituals, and treasured family gatherings.",
    previewImage: BASE_IMAGES.kanchipuram,
    previewColor: makeColorVariant("kanchipuram", "silk-preview", "Peacock Blue", "#006B8E", { isOriginal: true }),
    featured: true,
  },
  {
    slug: "soft-silk-sarees",
    name: "Soft Silk Sarees",
    shortName: "Soft Silk",
    route: "/soft-silk-sarees",
    tagline: "Featherlight fluid grace",
    description: "Butter-soft pure silk drapes with subtle antique zari butti for effortless all-day elegance.",
    previewImage: BASE_IMAGES.softSilk,
    previewColor: makeColorVariant("softSilk", "soft-preview", "Lavender", "#9B72CF", {
      targetHue: 268,
      targetSat: 0.48,
      satScale: 0.72,
      lightScale: 1.48,
      satMix: 0.6,
    }),
    featured: true,
  },
  {
    slug: "cotton-sarees",
    name: "Cotton Sarees",
    shortName: "Cotton",
    route: "/cotton-sarees",
    tagline: "Breathable handloom artistry",
    description: "Crisp, airy handloom cotton drapes with fine selvedge borders tailored for Indian summers and grace.",
    previewImage: BASE_IMAGES.cotton,
    previewColor: makeColorVariant("cotton", "cotton-preview", "Sky Blue", "#1E54B8", { isOriginal: true }),
    featured: true,
  },
  {
    slug: "banarasi-sarees",
    name: "Banarasi Sarees",
    shortName: "Banarasi",
    route: "/banarasi-sarees",
    tagline: "Opulent floral zari brocade",
    description: "Rich Varanasi-inspired brocade weaves featuring intricate metallic gold jaal motifs and grand pallus.",
    previewImage: BASE_IMAGES.banarasi,
    previewColor: makeColorVariant("banarasi", "banarasi-preview", "Royal Red", "#9E1B32", {
      targetHue: 352,
      targetSat: 0.74,
      satScale: 1.05,
      lightScale: 1.05,
      satMix: 0.55,
    }),
    featured: true,
  },
  {
    slug: "kanchipuram-sarees",
    name: "Kanchipuram Sarees",
    shortName: "Kanchipuram",
    route: "/kanchipuram-sarees",
    tagline: "Iconic temple zari borders",
    description: "Regal South Indian Kanchipuram drapes celebrated for broad gold zari borders and rich checked pallus.",
    previewImage: BASE_IMAGES.kanchipuram,
    previewColor: makeColorVariant("kanchipuram", "kanchi-preview", "Maroon", "#6E1A2C", {
      targetHue: 348,
      targetSat: 0.68,
      satScale: 0.92,
      lightScale: 0.78,
      satMix: 0.55,
    }),
    featured: true,
  },
  {
    slug: "organza-sarees",
    name: "Organza Sarees",
    shortName: "Organza",
    route: "/organza-sarees",
    tagline: "Translucent modern sophistication",
    description: "Airy, luminous organza silhouettes delicately accented with fine zari motifs and pastel poise.",
    previewImage: BASE_IMAGES.softSilk,
    previewColor: makeColorVariant("softSilk", "organza-preview", "Peach", "#E89B84", {
      targetHue: 18,
      targetSat: 0.62,
      satScale: 0.85,
      lightScale: 1.62,
      satMix: 0.68,
    }),
  },
  {
    slug: "chiffon-sarees",
    name: "Chiffon Sarees",
    shortName: "Chiffon",
    route: "/chiffon-sarees",
    tagline: "Weightless flowing allure",
    description: "Softly cascading chiffon sarees finished with graceful scalloped trims for effortless evening movement.",
    previewImage: BASE_IMAGES.designer,
    previewColor: makeColorVariant("designer", "chiffon-preview", "Wine", "#6D1B3B", {
      targetHue: 336,
      targetSat: 0.64,
      satScale: 0.88,
      lightScale: 0.82,
      satMix: 0.6,
    }),
  },
  {
    slug: "georgette-sarees",
    name: "Georgette Sarees",
    shortName: "Georgette",
    route: "/georgette-sarees",
    tagline: "Fluid drape with sparkle",
    description: "Refined georgette weaves combining forgiving elegance with delicate borders and radiant fall.",
    previewImage: BASE_IMAGES.designer,
    previewColor: makeColorVariant("designer", "georgette-preview", "Navy Blue", "#1A2E5C", {
      targetHue: 222,
      targetSat: 0.6,
      satScale: 0.85,
      lightScale: 0.72,
      satMix: 0.58,
    }),
  },
  {
    slug: "designer-sarees",
    name: "Designer Sarees",
    shortName: "Designer",
    route: "/designer-sarees",
    tagline: "Contemporary couture finishing",
    description: "Curated statement sarees blending traditional Indian draping with scalloped embroidery and crystal detail.",
    previewImage: BASE_IMAGES.designer,
    previewColor: makeColorVariant("designer", "designer-preview", "Emerald Green", "#0D7A72", { isOriginal: true }),
    featured: true,
  },
  {
    slug: "wedding-collection",
    name: "Wedding Sarees",
    shortName: "Wedding",
    route: "/wedding-collection",
    tagline: "Bridal heirloom magnificence",
    description: "Auspicious bridal silks and richly woven brocade sarees created for weddings, muhurthams, and receptions.",
    previewImage: BASE_IMAGES.banarasi,
    previewColor: makeColorVariant("banarasi", "wedding-preview", "Bridal Red", "#A1162B", {
      targetHue: 355,
      targetSat: 0.78,
      satScale: 1.08,
      lightScale: 1.02,
      satMix: 0.6,
    }),
    featured: true,
  },
  {
    slug: "stone-work-sarees",
    name: "Stone Work Sarees",
    shortName: "Stone Work",
    route: "/stone-work-sarees",
    tagline: "Shimmering hand-set radiance",
    description: "Evening drapes adorned with hand-placed shimmering crystal stones along the body and scalloped pallu.",
    previewImage: BASE_IMAGES.designer,
    previewColor: makeColorVariant("designer", "stone-preview", "Royal Blue", "#1E4399", {
      targetHue: 222,
      targetSat: 0.72,
      satScale: 1.0,
      lightScale: 1.04,
      satMix: 0.58,
    }),
    featured: true,
  },
  {
    slug: "party-wear-sarees",
    name: "Party Wear Sarees",
    shortName: "Party Wear",
    route: "/party-wear-sarees",
    tagline: "Luminous evening elegance",
    description: "Statement cocktail and reception sarees rendered in jewel tones, champagne hues, and refined sheen.",
    previewImage: BASE_IMAGES.designer,
    previewColor: makeColorVariant("designer", "party-preview", "Champagne Gold", "#B99A5B", {
      targetHue: 40,
      targetSat: 0.44,
      satScale: 0.6,
      lightScale: 1.55,
      satMix: 0.72,
    }),
  },
  {
    slug: "traditional-sarees",
    name: "Traditional Sarees",
    shortName: "Traditional",
    route: "/traditional-sarees",
    tagline: "Heritage motifs preserved",
    description: "Authentic classic weaves celebrating temple borders, paisley pallus, and auspicious festive palettes.",
    previewImage: BASE_IMAGES.kanchipuram,
    previewColor: makeColorVariant("kanchipuram", "trad-preview", "Mustard Yellow", "#C79424", {
      targetHue: 42,
      targetSat: 0.72,
      satScale: 0.92,
      lightScale: 1.38,
      satMix: 0.62,
    }),
  },
  {
    slug: "daily-wear-sarees",
    name: "Daily Wear Sarees",
    shortName: "Daily Wear",
    route: "/daily-wear-sarees",
    tagline: "Comfort with quiet polish",
    description: "Soft, breathable cotton and lightweight drapes designed for workdays, errands, and everyday poise.",
    previewImage: BASE_IMAGES.cotton,
    previewColor: makeColorVariant("cotton", "daily-preview", "Bottle Green", "#1E5942", {
      targetHue: 156,
      targetSat: 0.56,
      satScale: 0.78,
      lightScale: 0.85,
      satMix: 0.58,
    }),
  },
  {
    slug: "embroidery-sarees",
    name: "Embroidery Sarees",
    shortName: "Embroidery",
    route: "/embroidery-sarees",
    tagline: "Intricate scalloped needlework",
    description: "Graceful sarees showcasing detailed beaded and embroidered scalloped edges across refined palettes.",
    previewImage: BASE_IMAGES.designer,
    previewColor: makeColorVariant("designer", "embroidery-preview", "Dusty Pink", "#B97D88", {
      targetHue: 348,
      targetSat: 0.36,
      satScale: 0.52,
      lightScale: 1.56,
      satMix: 0.72,
    }),
  },
];

export const HEADER_NAV_LINKS = [
  { label: "Home", path: "/home" },
  { label: "All Sarees", path: "/collections" },
  { label: "Silk Sarees", path: "/silk-sarees" },
  { label: "Cotton Sarees", path: "/cotton-sarees" },
  { label: "Banarasi Sarees", path: "/banarasi-sarees" },
  { label: "Kanchipuram Sarees", path: "/kanchipuram-sarees" },
  { label: "Soft Silk Sarees", path: "/soft-silk-sarees" },
  { label: "Stone Work Sarees", path: "/stone-work-sarees" },
  { label: "Designer Sarees", path: "/designer-sarees" },
  { label: "Wedding Collection", path: "/wedding-collection" },
  { label: "Contact", path: "/contact" },
] as const;

export function getCategoryBySlug(slug: string): SareeCategoryInfo | undefined {
  return SAREE_CATEGORIES.find((cat) => cat.slug === slug);
}

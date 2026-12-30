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
    imageSrc?: string;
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
    imageSrc: opts.imageSrc ?? BASE_IMAGES[base],
    recolor: {
      ...profile,
      targetHue: opts.targetHue ?? profile.sourceHue,
      satScale: opts.satScale ?? 1,
      targetSat: opts.targetSat,
      satMix: opts.satMix ?? 0.5,
      lightScale: opts.lightScale ?? 1,
      isOriginal: opts.isOriginal ?? Boolean(opts.imageSrc),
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
    previewImage: "/images/sarees/silk/dola-silk-wine-red.jpg",
    previewColor: makeColorVariant("kanchipuram", "silk-preview", "Wine-Red", "#6D0F38", {
      imageSrc: "/images/sarees/silk/dola-silk-wine-red.jpg",
      isOriginal: true,
    }),
    featured: true,
  },
  {
    slug: "soft-silk-sarees",
    name: "Soft Silk Sarees",
    shortName: "Soft Silk",
    route: "/soft-silk-sarees",
    tagline: "Soft zari butta, lightweight festive grace",
    description: "Floral zari butta soft silk saree crafted for a lightweight, effortless drape — festive and wedding wear.",
    previewImage: "/images/sarees/soft-silk/floral-zari-butta-olive-navy.jpg",
    previewColor: makeColorVariant("softSilk", "soft-preview", "Olive Green & Navy Blue", "#5E6334", {
      imageSrc: "/images/sarees/soft-silk/floral-zari-butta-olive-navy.jpg",
      isOriginal: true,
    }),
    featured: true,
  },
  {
    slug: "cotton-sarees",
    name: "Cotton Sarees",
    shortName: "Cotton",
    route: "/cotton-sarees",
    tagline: "Slub Khadi Cotton, assured color",
    description: "Khadi Cotton saree crafted in authentic Slub Khadi Cotton with unstitched running blouse piece and assured color.",
    previewImage: "/images/sarees/cotton/khadi-cotton-grey-cream.jpg",
    previewColor: makeColorVariant("cotton", "cotton-preview", "Grey/Cream", "#6B6D70", {
      imageSrc: "/images/sarees/cotton/khadi-cotton-grey-cream.jpg",
      isOriginal: true,
    }),
    featured: true,
  },
  {
    slug: "banarasi-sarees",
    name: "Banarasi Sarees",
    shortName: "Banarasi",
    route: "/banarasi-sarees",
    tagline: "Tissue & checked zari silk weaves",
    description: "Banarasi tissue silk and Banarasi-inspired checked silk sarees with intricate zari borders and grand pallus.",
    previewImage: "/images/sarees/banarasi/banarasi-checked-red-deep-maroon.jpg",
    previewColor: makeColorVariant("banarasi", "banarasi-preview", "Red & Deep Maroon", "#B51724", {
      imageSrc: "/images/sarees/banarasi/banarasi-checked-red-deep-maroon.jpg",
      isOriginal: true,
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
    previewImage: "/images/sarees/kanchipuram/vaira-oosi-royal-purple-teal.jpg",
    previewColor: makeColorVariant("kanchipuram", "kanchi-preview", "Royal Purple & Teal Border", "#7A1278", {
      imageSrc: "/images/sarees/kanchipuram/vaira-oosi-royal-purple-teal.jpg",
      isOriginal: true,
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
    tagline: "Soft woven checks & zari border",
    description: "Soft, breathable Elampillai-woven viscose georgette sarees with woven checks and zari border.",
    previewImage: "/images/sarees/georgette/bright-yellow-checked-viscose-georgette.jpg",
    previewColor: makeColorVariant("designer", "georgette-preview", "Bright Yellow", "#F0C40A", {
      imageSrc: "/images/sarees/georgette/bright-yellow-checked-viscose-georgette.jpg",
      isOriginal: true,
    }),
  },
  {
    slug: "designer-sarees",
    name: "Designer Sarees",
    shortName: "Designer",
    route: "/designer-sarees",
    tagline: "Embroidered zigzag & floral tassel drapes",
    description: "Curated designer sarees featuring butterfly zigzag embroidery and floral zari tassel craftsmanship.",
    previewImage: "/images/sarees/designer/floral-zari-tassel-teal-green.jpg",
    previewColor: makeColorVariant("designer", "designer-preview", "Teal Green", "#066B75", {
      imageSrc: "/images/sarees/designer/floral-zari-tassel-teal-green.jpg",
      isOriginal: true,
    }),
    featured: true,
  },
  {
    slug: "wedding-collection",
    name: "Wedding Sarees",
    shortName: "Wedding",
    route: "/wedding-collection",
    tagline: "Bridal heirloom magnificence",
    description: "Auspicious bridal silks and richly woven brocade sarees created for weddings, muhurthams, and receptions.",
    previewImage: "/images/sarees/wedding/bridal-zari-crimson-red-emerald.jpg",
    previewColor: makeColorVariant("banarasi", "wedding-preview", "Crimson Red & Emerald Green", "#B8301C", {
      imageSrc: "/images/sarees/wedding/bridal-zari-crimson-red-emerald.jpg",
      isOriginal: true,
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
    previewImage: "/images/sarees/stone-work/glory-silk-stone-silver-grey.jpg",
    previewColor: makeColorVariant("designer", "stone-preview", "Silver Grey", "#9EA6B0", {
      imageSrc: "/images/sarees/stone-work/glory-silk-stone-silver-grey.jpg",
      isOriginal: true,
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
    previewImage: "/images/sarees/party-wear/scallop-embroidery-wine-maroon.jpg",
    previewColor: makeColorVariant("designer", "party-preview", "Wine Maroon", "#5C0B22", {
      imageSrc: "/images/sarees/party-wear/scallop-embroidery-wine-maroon.jpg",
      isOriginal: true,
    }),
  },
  {
    slug: "traditional-sarees",
    name: "Traditional Sarees",
    shortName: "Traditional",
    route: "/traditional-sarees",
    tagline: "Heritage paisley & zari weaves",
    description: "Traditional silk sarees featuring intricate paisley butta designs, rich contrast zari borders, and grand floral pallus.",
    previewImage: "/images/sarees/silk/paisley-butta-olive-gold-maroon.jpg",
    previewColor: makeColorVariant("kanchipuram", "trad-preview", "Olive Gold with Maroon Zari Border", "#8B8A4E", {
      imageSrc: "/images/sarees/silk/paisley-butta-olive-gold-maroon.jpg",
      isOriginal: true,
    }),
  },
  {
    slug: "daily-wear-sarees",
    name: "Daily Wear Sarees",
    shortName: "Daily Wear",
    route: "/daily-wear-sarees",
    tagline: "Soft breathable crepe silk drapes",
    description: "Soft, breathable handloom crepe silk sarees with rich drape and detailed borders for everyday comfort.",
    previewImage: "/images/sarees/daily-wear/crepe-silk-maroon-green.jpg",
    previewColor: makeColorVariant("cotton", "daily-preview", "Maroon & Green", "#7C1820", {
      imageSrc: "/images/sarees/daily-wear/crepe-silk-maroon-green.jpg",
      isOriginal: true,
    }),
  },
  {
    slug: "embroidery-sarees",
    name: "Embroidery Sarees",
    shortName: "Embroidery",
    route: "/embroidery-sarees",
    tagline: "Crush sarees with embroidered blouse",
    description: "Christmas Special crush sarees with matching tassels and rich contrast embroidered blouse pieces.",
    previewImage: "/images/sarees/embroidery/christmas-crush-rose-coral.jpg",
    previewColor: makeColorVariant("designer", "embroidery-preview", "Rose Coral", "#C86464", {
      imageSrc: "/images/sarees/embroidery/christmas-crush-rose-coral.jpg",
      isOriginal: true,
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

import type { BasePhotoKey, CategorySlug, SareeColorVariant, SareeProduct } from "../types/saree";
import {
  CATEGORIES,
  COLORS_PER_DESIGN,
  DESIGNS_PER_CAT,
  IMG_ROOT,
  resolveSwatchImagePath,
} from "./catalogConfig";

export { CATEGORIES, COLORS_PER_DESIGN, DESIGNS_PER_CAT, IMG_ROOT };

const CATEGORY_BASE_PHOTO: Record<string, BasePhotoKey> = {
  cotton: "cotton",
  banarasi: "banarasi",
  kanchipuram: "kanchipuram",
  "soft-silk": "softSilk",
  "stone-work": "designer",
  "party-wear": "designer",
  wedding: "banarasi",
  designer: "designer",
};

/**
 * Complete JS PEACOCK SAREE'S catalog built directly from editable CATEGORIES config.
 * - DESIGNS_PER_CAT = 3 distinct designs/models per category (24 cards across 8 categories)
 * - COLORS_PER_DESIGN = 3 color swatches per design (72 unique image paths under IMG_ROOT)
 * - Every swatch maps to its own unique static image file (zero shared image paths).
 */
export const SAREES: SareeProduct[] = CATEGORIES.flatMap((category) => {
  const designs = category.designs;
  const basePhoto = CATEGORY_BASE_PHOTO[category.key] ?? "designer";

  return designs.map((design): SareeProduct => {
    const colorVariants = design.colors.slice(0, COLORS_PER_DESIGN).map(
      (color): SareeColorVariant => ({
        id: color.id,
        name: color.name,
        swatchHex: color.swatchHex,
        imageSrc: resolveSwatchImagePath(category.folder, design.id, color),
      })
    ) as [SareeColorVariant, SareeColorVariant, SareeColorVariant];

    return {
      id: design.id,
      slug: design.slug,
      name: design.name,
      sku: design.sku,
      category: category.slug,
      secondaryCategories: design.secondaryCategories,
      categoryLabel: category.categoryLabel,
      price: design.price,
      originalPrice: design.originalPrice,
      basePhoto,
      baseImageSrc: colorVariants[0].imageSrc,
      description: design.description,
      fabric: design.fabric,
      weave: design.weave,
      border: design.border,
      blouse: design.blouse,
      length: design.length,
      occasion: design.occasion,
      care: design.care,
      isNewArrival: design.isNewArrival,
      isBestSeller: design.isBestSeller,
      poseNote: design.poseNote,
      priceNote: design.priceNote,
      productNote: design.productNote,
      colors: colorVariants,
    };
  });
});

export function getSareeBySlug(slug: string): SareeProduct | undefined {
  return SAREES.find((s) => s.slug === slug);
}

export function getSareesByCategory(slug: CategorySlug): SareeProduct[] {
  return SAREES.filter(
    (s) => s.category === slug || s.secondaryCategories.includes(slug)
  );
}

export function getNewArrivals(): SareeProduct[] {
  return SAREES.filter((s) => s.isNewArrival);
}

export function getBestSellers(): SareeProduct[] {
  return SAREES.filter((s) => s.isBestSeller);
}

export function searchSarees(query: string): SareeProduct[] {
  const q = query.trim().toLowerCase();
  if (!q) return SAREES;
  return SAREES.filter((s) => {
    const colorMatch = s.colors.some((c) => c.name.toLowerCase().includes(q));
    return (
      s.name.toLowerCase().includes(q) ||
      s.categoryLabel.toLowerCase().includes(q) ||
      s.fabric.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.occasion.toLowerCase().includes(q) ||
      colorMatch
    );
  });
}

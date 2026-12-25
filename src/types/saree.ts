import type { FabricRecolorSpec } from "../utils/recolorImage";

export type CategorySlug =
  | "silk-sarees"
  | "soft-silk-sarees"
  | "cotton-sarees"
  | "banarasi-sarees"
  | "kanchipuram-sarees"
  | "organza-sarees"
  | "chiffon-sarees"
  | "georgette-sarees"
  | "designer-sarees"
  | "wedding-collection"
  | "stone-work-sarees"
  | "party-wear-sarees"
  | "traditional-sarees"
  | "daily-wear-sarees"
  | "embroidery-sarees";

export type BasePhotoKey =
  | "banarasi"
  | "kanchipuram"
  | "softSilk"
  | "cotton"
  | "designer";

export interface SareeColorVariant {
  id: string;
  name: string;
  swatchHex: string;
  /** Direct unique static image path under IMG_ROOT ("/images/sarees/...") */
  imageSrc: string;
  /** Optional fallback recolor spec when no static imageSrc is provided */
  recolor?: FabricRecolorSpec;
}

export interface SareeProduct {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: CategorySlug;
  secondaryCategories: CategorySlug[];
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  basePhoto: BasePhotoKey;
  baseImageSrc: string;
  description: string;
  fabric: string;
  weave: string;
  border: string;
  blouse: string;
  length: string;
  occasion: string;
  care: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  poseNote?: string;
  priceNote?: string;
  productNote?: string;
  /** Strictly 3 distinct colour variations for every design */
  colors: [SareeColorVariant, SareeColorVariant, SareeColorVariant];
}

export interface SareeCategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  route: string;
  description: string;
  tagline: string;
  previewImage: string;
  previewColor: SareeColorVariant;
  featured?: boolean;
}

export interface CartItem {
  /** Composite key `${productId}__${colorId}` so same saree in 2 colors stays separate */
  cartKey: string;
  productId: string;
  slug: string;
  name: string;
  categoryLabel: string;
  colorId: string;
  colorName: string;
  swatchHex: string;
  imageSrc: string;
  baseImageSrc: string;
  recolor?: FabricRecolorSpec;
  price: number;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  slug: string;
  name: string;
  categoryLabel: string;
  price: number;
  defaultColorId: string;
}

export interface SampleReview {
  id: string;
  name: string;
  city: string;
  rating: number;
  sareeType: string;
  comment: string;
  isSample: true;
}

import type { CategorySlug } from "../types/saree";


/**
 * =============================================================================
 * JS PEACOCK SAREE'S — EDITABLE CATALOG CONFIGURATION
 * =============================================================================
 * Update any category, design title, price, or swatch color below.
 * Every color swatch maps directly to its own unique image file under IMG_ROOT:
 *   `${IMG_ROOT}${category.folder}/${design.id}-${color.id}.jpg`
 * No two swatches or designs ever share an image path.
 */
export const IMG_ROOT = "/images/sarees/";
export const DESIGNS_PER_CAT = 3;
export const COLORS_PER_DESIGN = 3;

export interface EditableColorSpec {
  id: string;
  name: string;
  swatchHex: string;
  /** Direct unique path under IMG_ROOT, auto-computed when omitted */
  imagePath?: string;
}

export interface EditableDesignSpec {
  id: string;
  slug: string;
  sku: string;
  name: string;
  price: number;
  originalPrice?: number;
  fabric: string;
  weave: string;
  border: string;
  blouse: string;
  length: string;
  occasion: string;
  care: string;
  description: string;
  poseNote: string;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  priceNote?: string;
  productNote?: string;
  secondaryCategories: CategorySlug[];
  colors: EditableColorSpec[];
}

export interface EditableCategorySpec {
  key: string;
  folder: string;
  slug: CategorySlug;
  label: string;
  categoryLabel: string;
  designs: EditableDesignSpec[];
}

export function resolveSwatchImagePath(
  folder: string,
  designId: string,
  color: EditableColorSpec
): string {
  return color.imagePath ?? `${IMG_ROOT}${folder}/${designId}-${color.id}.jpg`;
}

export const CATEGORIES: EditableCategorySpec[] = [
  // 1. COTTON
  {
    key: "cotton",
    folder: "cotton",
    slug: "cotton-sarees",
    label: "Cotton",
    categoryLabel: "Cotton Saree",
    designs: [
      {
        id: "khadi-cotton",
        slug: "khadi-cotton",
        sku: "JSP-CTN-104",
        name: "Khadi Cotton",
        price: 850,
        fabric: "Slub Khadi Cotton",
        weave: "Authentic Slub Khadi Striped Weave",
        border: "Contrast Woven Striped Border with Tassels",
        blouse: "Unstitched running blouse piece (blouse is not stitched)",
        length: "5.5 m Saree + Unstitched Running Blouse Piece",
        occasion: "Office, Daily Wear, Casual Festive",
        care: "Gentle Hand Wash",
        description:
          "Unstitched running blouse piece (blouse is not stitched), Slub Khadi Cotton, assured color.",
        poseNote: "Full front mirror drape — original unedited photo",
        priceNote: "No shipping",
        productNote:
          "Unstitched running blouse piece (blouse is not stitched), Slub Khadi Cotton, assured color.",
        isNewArrival: true,
        secondaryCategories: ["daily-wear-sarees"],
        colors: [
          {
            id: "grey-cream",
            name: "Grey/Cream",
            swatchHex: "#6B6D70",
            imagePath: "/images/sarees/cotton/khadi-cotton-grey-cream.jpg",
          },
          {
            id: "black-multi",
            name: "Black/Multi",
            swatchHex: "#1E1E22",
            imagePath: "/images/sarees/cotton/khadi-cotton-black-multi.jpg",
          },
          {
            id: "yellow-blue",
            name: "Yellow/Blue",
            swatchHex: "#E5C220",
            imagePath: "/images/sarees/cotton/khadi-cotton-yellow-blue.jpg",
          },
        ],
      },
      {
        id: "pure-rainbow-linen-cotton",
        slug: "pure-rainbow-linen-cotton-sarees",
        sku: "JSP-CTN-105",
        name: "Pure Rainbow Linen Cotton Sarees",
        price: 750,
        fabric: "Pure Rainbow Linen Cotton",
        weave: "Digital Printed Rainbow Stripes",
        border: "Rainbow Striped Border with Tassels",
        blouse: "Running blouse piece",
        length: "5.5 m Saree + Running Blouse Piece",
        occasion: "Daily Wear, Office, Casual Festive",
        care: "Gentle Hand Wash",
        description:
          "Pure Rainbow Linen Cotton Sarees with digital printed pattu and running blouse. Free shipping.",
        poseNote: "Full front portrait — original uploaded photo",
        priceNote: "Free shipping",
        productNote: "Digital printed pattu & running blouse. Free shipping.",
        isNewArrival: true,
        secondaryCategories: ["daily-wear-sarees"],
        colors: [
          {
            id: "white",
            name: "White",
            swatchHex: "#F5F5F0",
            imagePath: "/images/sarees/cotton/1000115003.jpg",
          },
          {
            id: "sky-blue",
            name: "Sky Blue",
            swatchHex: "#6DA0C2",
            imagePath: "/images/sarees/cotton/1000115001.jpg",
          },
          {
            id: "black",
            name: "Black",
            swatchHex: "#1E1E22",
            imagePath: "/images/sarees/cotton/1000115002.jpg",
          },
        ],
      },
      {
        id: "grand-crystal-banarasi-silk-cotton-digital-print",
        slug: "grand-crystal-banarasi-silk-cotton-digital-print-saree",
        sku: "JSP-CTN-106",
        name: "Grand Crystal Banarasi Silk Cotton Digital Print Saree",
        price: 750,
        originalPrice: 1000,
        fabric: "Weightless Mixed Silk Cotton",
        weave: "Digital Print Body with Woven Banarasi Border",
        border: "Grand Woven Banarasi Zari Border",
        blouse: "Contrast blouse piece",
        length: "5.5 m Saree + Contrast Blouse Piece",
        occasion: "Festive, Traditional, Casual Party",
        care: "Dry Clean / Gentle Wash",
        description:
          "Grand Crystal Banarasi Silk Cotton Digital Print Saree crafted in weightless mixed cotton with an ornate Banarasi border and contrast blouse piece.",
        poseNote: "Folded full border & print display — original uploaded photo",
        productNote:
          "Weightless mixed cotton, Banarasi border & contrast blouse.",
        isNewArrival: true,
        secondaryCategories: ["daily-wear-sarees", "traditional-sarees"],
        colors: [
          {
            id: "green",
            name: "Green",
            swatchHex: "#1D3B32",
            imagePath: "/images/sarees/cotton/1000116236.jpg",
          },
          {
            id: "brown-black",
            name: "Brown/Black",
            swatchHex: "#2F2622",
            imagePath: "/images/sarees/cotton/1000116237.jpg",
          },
          {
            id: "maroon",
            name: "Maroon",
            swatchHex: "#5E1E32",
            imagePath: "/images/sarees/cotton/1000116238.jpg",
          },
        ],
      },
    ],
  },

  // 2. BANARASI
  {
    key: "banarasi",
    folder: "banarasi",
    slug: "banarasi-sarees",
    label: "Banarasi",
    categoryLabel: "Banarasi Saree",
    designs: [
      {
        id: "banarasi-tissue-silk",
        slug: "banarasi-tissue-silk-saree",
        sku: "JSP-BNR-204",
        name: "Banarasi Tissue Silk Saree",
        price: 1000,
        fabric: "Lightweight Tissue Silk",
        weave: "Intricate Zari Body Weave with Metallic Sheen",
        border: "Contrast Woven Zari Border",
        blouse: "Matching Tissue Silk Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Weddings & Festive Occasions",
        care: "Dry Clean Only",
        description:
          "Lightweight tissue silk with metallic sheen, intricate zari body weave, floral/paisley pallu, contrast zari border, and matching blouse piece. Ideal for weddings & festive occasions.",
        poseNote: "Flat-lay showing zari body weave, floral/paisley pallu & folded blouse piece — original photo",
        productNote:
          "Lightweight tissue silk with metallic sheen, intricate zari body weave, floral/paisley pallu, contrast zari border, and matching blouse piece. Ideal for weddings & festive occasions.",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "wedding-collection", "traditional-sarees"],
        colors: [
          {
            id: "sage-green-gold",
            name: "Sage Green & Gold",
            swatchHex: "#8FA89B",
            imagePath: "/images/sarees/banarasi/banarasi-tissue-sage-green-gold.jpg",
          },
          {
            id: "ice-blue-turquoise",
            name: "Ice Blue & Turquoise",
            swatchHex: "#4E9DB8",
            imagePath: "/images/sarees/banarasi/banarasi-tissue-ice-blue-turquoise.jpg",
          },
          {
            id: "pastel-mint-yellow",
            name: "Pastel Mint & Yellow",
            swatchHex: "#C9CE8C",
            imagePath: "/images/sarees/banarasi/banarasi-tissue-pastel-mint-yellow.jpg",
          },
        ],
      },
      {
        id: "banarasi-inspired-checked-silk",
        slug: "banarasi-inspired-checked-silk-saree",
        sku: "JSP-BNR-205",
        name: "Banarasi-Inspired Checked Silk Saree",
        price: 950,
        fabric: "Soft Banarasi-Inspired Silk",
        weave: "Traditional Checks with Golden Zari Detailing",
        border: "Rich Contrast Border with Intricate Motifs",
        blouse: "Matching Contrast Blouse Piece (included in 6.30 m)",
        length: "6.30 m (with blouse)",
        occasion: "Weddings & Festivals",
        care: "Dry Clean Only",
        description:
          "Traditional checks with golden zari detailing, rich contrast border with intricate motifs, grand zari pallu, and matching contrast blouse piece. Length: 6.30 m (with blouse). Soft drape, ideal for weddings & festivals.",
        poseNote: "Flat-lay showing checked zari body, intricate border, grand pallu & contrast blouse piece — original photo",
        productNote:
          "Traditional checks with golden zari detailing, rich contrast border with intricate motifs, grand zari pallu, matching contrast blouse piece. Length: 6.30 m (with blouse). Soft drape, ideal for weddings & festivals.",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "wedding-collection", "traditional-sarees"],
        colors: [
          {
            id: "mustard-yellow-red",
            name: "Mustard Yellow & Red",
            swatchHex: "#D98A16",
            imagePath: "/images/sarees/banarasi/banarasi-checked-mustard-yellow-red.jpg",
          },
          {
            id: "red-deep-maroon",
            name: "Red & Deep Maroon",
            swatchHex: "#B51724",
            imagePath: "/images/sarees/banarasi/banarasi-checked-red-deep-maroon.jpg",
          },
          {
            id: "deep-peacock-green-red",
            name: "Deep Peacock Green & Red",
            swatchHex: "#0B4F4A",
            imagePath: "/images/sarees/banarasi/banarasi-checked-deep-peacock-green-red.jpg",
          },
        ],
      },
      {
        id: "banarasi-katan-soft-silk",
        slug: "banarasi-katan-soft-silk-saree",
        sku: "JSP-BNR-206",
        name: "Banarasi Katan Soft Silk Saree",
        price: 1100,
        fabric: "Banarasi Katan Soft Silk",
        weave: "Gold Zari Stripes with Brocade Pallu",
        border: "Contrast Temple Zari Border",
        blouse: "Matching Jacquard Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Weddings, Festive & Traditional Occasions",
        care: "Dry Clean Only",
        description:
          "Soft silk, gold zari stripes, contrast temple border, brocade pallu & jacquard blouse. In Stock.",
        poseNote: "Showing gold zari stripes, contrast temple border, brocade pallu & jacquard blouse — original photos",
        productNote:
          "Soft silk, gold zari stripes, contrast temple border, brocade pallu & jacquard blouse. In Stock.",
        isNewArrival: true,
        secondaryCategories: ["soft-silk-sarees", "silk-sarees"],
        colors: [
          {
            id: "maroon-coral-pink",
            name: "Maroon & Coral Pink",
            swatchHex: "#A60B28",
            imagePath: "/images/sarees/banarasi/banarasi-katan-maroon-coral-pink.jpg",
          },
          {
            id: "navy-blue-slate-grey",
            name: "Navy Blue & Slate Grey",
            swatchHex: "#101E63",
            imagePath: "/images/sarees/banarasi/banarasi-katan-navy-blue-slate-grey.jpg",
          },
          {
            id: "teal-green-ash-grey",
            name: "Teal Green & Ash Grey",
            swatchHex: "#0C4042",
            imagePath: "/images/sarees/banarasi/banarasi-katan-teal-green-ash-grey.jpg",
          },
        ],
      },
    ],
  },

  // 3. KANCHIPURAM
  {
    key: "kanchipuram",
    folder: "kanchipuram",
    slug: "kanchipuram-sarees",
    label: "Kanchipuram",
    categoryLabel: "Kanchipuram Saree",
    designs: [
      {
        id: "kanchipuram-soft-silk",
        slug: "kanchipuram-soft-silk-saree",
        sku: "JSP-KNC-304",
        name: "Kanchipuram Soft Silk Saree",
        price: 850,
        fabric: "Lightweight Soft Silk",
        weave: "All-Over Copper & Gold Zari Buttas",
        border: "Contrast Woven Zari Border",
        blouse: "Matching Contrast Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Festive, Temple Visit, Family Function & Wedding Guest",
        care: "Dry Clean Only",
        description:
          "Lightweight soft silk, all-over copper & gold zari buttas, rich contrast pallu & blouse. Ready to ship.",
        poseNote: "Flat-lay showing zari buttas, rich contrast pallu with tassels & folded blouse piece — original photo",
        productNote:
          "Lightweight soft silk, all-over copper & gold zari buttas, rich contrast pallu & blouse. Ready to ship.",
        isNewArrival: true,
        secondaryCategories: ["soft-silk-sarees", "silk-sarees"],
        colors: [
          {
            id: "black-rani-pink",
            name: "Black & Rani Pink",
            swatchHex: "#1F2229",
            imagePath: "/images/sarees/kanchipuram/kanchipuram-soft-black-rani-pink.jpg",
          },
          {
            id: "slate-blue-grey-hot-pink",
            name: "Slate Blue-Grey & Hot Pink",
            swatchHex: "#7A93A4",
            imagePath: "/images/sarees/kanchipuram/kanchipuram-soft-slate-blue-grey-hot-pink.jpg",
          },
          {
            id: "cream-ivory-bright-pink",
            name: "Cream/Ivory & Bright Pink",
            swatchHex: "#E3E1C8",
            imagePath: "/images/sarees/kanchipuram/kanchipuram-soft-cream-ivory-bright-pink.jpg",
          },
          {
            id: "dark-navy-blue-antique-gold-grey",
            name: "Dark Navy Blue & Antique Gold-Grey",
            swatchHex: "#14243B",
            imagePath: "/images/sarees/kanchipuram/kanchipuram-soft-dark-navy-antique-gold.jpg",
          },
        ],
      },
      {
        id: "kanchipuram-handloom-vaira-oosi-soft-silk",
        slug: "kanchipuram-handloom-vaira-oosi-soft-silk-saree",
        sku: "JSP-KNC-305",
        name: "Kanchipuram Handloom Vaira Oosi Soft Silk Saree",
        price: 950,
        fabric: "Handloom Vaira Oosi Soft Silk (Double Warp)",
        weave: "Copper Zari Vaira Oosi Stripes & Motifs",
        border: "Contrast Teal Zari Paisley Border",
        blouse: "Contrast Blouse Piece (included)",
        length: "6.25 m (with contrast blouse)",
        occasion: "Weddings, Festive, Temple Visit & Traditional Functions",
        care: "Dry Clean Only",
        description:
          "6.25m, copper zari, double warp, rich pallu & contrast blouse.",
        poseNote: "Folded showcase displaying copper zari vaira oosi weave & contrast teal border — original photo",
        productNote:
          "6.25m, copper zari, double warp, rich pallu & contrast blouse.",
        isNewArrival: true,
        secondaryCategories: ["soft-silk-sarees", "silk-sarees"],
        colors: [
          {
            id: "royal-purple-teal-border",
            name: "Royal Purple & Teal Border",
            swatchHex: "#7A1278",
            imagePath: "/images/sarees/kanchipuram/vaira-oosi-royal-purple-teal.jpg",
          },
          {
            id: "champagne-gold-cream-teal-border",
            name: "Champagne Gold/Cream & Teal Border",
            swatchHex: "#DCC8A0",
            imagePath: "/images/sarees/kanchipuram/vaira-oosi-champagne-gold-cream-teal.jpg",
          },
          {
            id: "rani-pink-teal-border",
            name: "Rani Pink & Teal Border",
            swatchHex: "#C7185B",
            imagePath: "/images/sarees/kanchipuram/vaira-oosi-rani-pink-teal.jpg",
          },
        ],
      },
    ],
  },

  // SILK SAREES
  {
    key: "silk",
    folder: "silk",
    slug: "silk-sarees",
    label: "Silk",
    categoryLabel: "Silk Saree",
    designs: [
      {
        id: "traditional-zari-butta-dola-silk",
        slug: "traditional-zari-butta-dola-silk-saree",
        sku: "JSP-SLK-450",
        name: "Traditional Zari Butta Dola Silk Saree",
        price: 850,
        fabric: "Dola Silk",
        weave: "Checked Zari Butta Weave with Contrast Pallu",
        border: "Traditional Woven Gold Zari Border with Tassels",
        blouse: "Contrast Matching Blouse Piece (included in 6.30m)",
        length: "6.30m (with blouse)",
        occasion: "Festive, Traditional, Wedding Guest",
        care: "Dry Clean Only",
        description:
          "Traditional Zari Butta Dola Silk Saree featuring a graceful checked zari butta body, rich contrast pallu with tassels, ornate zari border, and matching contrast blouse piece. Length: 6.30m (with blouse).",
        poseNote: "Flat-lay full drape & contrast blouse piece — original photo",
        productNote:
          "Zari butta body, rich contrast pallu, and matching blouse piece. Length: 6.30m (with blouse).",
        isNewArrival: true,
        secondaryCategories: ["traditional-sarees"],
        colors: [
          {
            id: "yellow-green",
            name: "Yellow-Green",
            swatchHex: "#D4B51A",
            imagePath: "/images/sarees/silk/dola-silk-yellow-green.jpg",
          },
          {
            id: "wine-red",
            name: "Wine-Red",
            swatchHex: "#6D0F38",
            imagePath: "/images/sarees/silk/dola-silk-wine-red.jpg",
          },
          {
            id: "mustard-maroon",
            name: "Mustard-Maroon",
            swatchHex: "#C9930F",
            imagePath: "/images/sarees/silk/dola-silk-mustard-maroon.jpg",
          },
        ],
      },
      {
        id: "premium-kanchipuram-inspired-silk",
        slug: "premium-kanchipuram-inspired-silk-saree",
        sku: "JSP-SLK-451",
        name: "Premium Kanchipuram-Inspired Silk Saree",
        price: 1850,
        fabric: "Kanchipuram-Inspired Jacquard Silk",
        weave: "Jacquard Weave with Zari Woven Floral & Mango (Paisley) Butta",
        border: "Rich Contrast Copper-Brown Woven Zari Border",
        blouse: "Matching Contrast Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Wedding, Muhurtham, Festive, Traditional",
        care: "Dry Clean Only",
        description:
          "Premium Kanchipuram-Inspired Silk Saree in rich Orange-Copper/Brown with intricate zari woven floral and mango (paisley) butta motifs, lustrous jacquard weave, contrast woven border, and grand pallu with matching blouse piece.",
        poseNote: "Folded showcase displaying mango zari motifs & contrast border — original photo",
        productNote:
          "Zari woven floral & mango butta, jacquard weave, grand pallu & contrast border. Inclusive of blouse piece.",
        isNewArrival: true,
        secondaryCategories: ["kanchipuram-sarees", "traditional-sarees"],
        colors: [
          {
            id: "orange-copper-brown",
            name: "Orange-Copper/Brown",
            swatchHex: "#C64B10",
            imagePath: "/images/sarees/silk/kanchipuram-inspired-orange-copper.jpg",
          },
        ],
      },
      {
        id: "traditional-paisley-butta-silk",
        slug: "traditional-paisley-butta-silk-saree",
        sku: "JSP-SLK-452",
        name: "Traditional Paisley Butta Silk Saree",
        price: 1750,
        fabric: "Traditional Woven Silk",
        weave: "Intricate Paisley Butta Designs & Grand Floral Pallu",
        border: "Rich Contrast Zari Border",
        blouse: "Matching Contrast Zari Blouse Piece (included in 6.30m)",
        length: "6.30m (with blouse)",
        occasion: "Weddings, Festivals & Special Occasions",
        care: "Dry Clean Only",
        description:
          "Elegant traditional silk saree with intricate paisley butta designs, rich contrast zari border, grand floral pallu, and soft graceful drape. Ideal for weddings, festivals, and special occasions.",
        poseNote: "Model back-drape showcase displaying paisley butta, zari border & blouse work — original photo",
        productNote:
          "Intricate paisley butta designs, rich contrast zari border, grand floral pallu, and soft graceful drape. Length: 6.30m (with blouse).",
        isNewArrival: true,
        secondaryCategories: ["traditional-sarees"],
        colors: [
          {
            id: "olive-gold-maroon-zari-border",
            name: "Olive Gold with Maroon Zari Border",
            swatchHex: "#8B8A4E",
            imagePath: "/images/sarees/silk/paisley-butta-olive-gold-maroon.jpg",
          },
          {
            id: "beige-silver-maroon-zari-border",
            name: "Beige Silver with Maroon Zari Border",
            swatchHex: "#B5ABA0",
            imagePath: "/images/sarees/silk/paisley-butta-beige-silver-maroon.jpg",
          },
          {
            id: "peach-pink-magenta-zari-border",
            name: "Peach Pink with Magenta Zari Border",
            swatchHex: "#DF918D",
            imagePath: "/images/sarees/silk/paisley-butta-peach-pink-magenta.jpg",
          },
        ],
      },
      {
        id: "new-year-special-kanchi-silk-aari-blouse",
        slug: "new-year-special-kanchi-silk-saree-with-hand-aari-work-blouse",
        sku: "JSP-SLK-453",
        name: "New Year Special Kanchi Silk Saree with Hand Aari Work Blouse",
        price: 950,
        fabric: "Tissue Silk (Kanchi Silk Finish)",
        weave: "Zari Striped & Floral Brocade Tissue Silk Weave",
        border: "Rich Contrast Woven Zari Border",
        blouse: "Contrast Hand Aari Work Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Contrast Aari Work Blouse Piece",
        occasion: "New Year Special, Festive, Wedding, Party Wear",
        care: "Dry Clean Only",
        description:
          "New Year Special Kanchi Silk Saree crafted in lustrous tissue silk with elegant woven zari motifs, rich contrast zari border, and a matching contrast Hand Aari Work blouse piece. Ready Stock for immediate dispatch.",
        poseNote: "Flat-lay showcase displaying saree weave, zari border & Hand Aari work blouse — original photo",
        priceNote: "Ready Stock",
        productNote:
          "Ready Stock · Tissue silk saree with contrast Hand Aari Work blouse piece.",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "blue-mint",
            name: "Blue/Mint",
            swatchHex: "#66B5A3",
            imagePath: "/images/sarees/silk/1000117155.jpg",
          },
          {
            id: "blue-silver",
            name: "Blue/Silver",
            swatchHex: "#9DA5B0",
            imagePath: "/images/sarees/silk/1000117151.jpg",
          },
          {
            id: "blue-teal",
            name: "Blue/Teal",
            swatchHex: "#157F8F",
            imagePath: "/images/sarees/silk/1000117152.jpg",
          },
          {
            id: "grey-blue",
            name: "Grey/Blue",
            swatchHex: "#626C7C",
            imagePath: "/images/sarees/silk/1000117157.jpg",
          },
        ],
      },
    ],
  },

  // 4. SOFT SILK
  {
    key: "soft-silk",
    folder: "soft-silk",
    slug: "soft-silk-sarees",
    label: "Soft Silk",
    categoryLabel: "Soft Silk Saree",
    designs: [
      {
        id: "floral-zari-butta-soft-silk",
        slug: "floral-zari-butta-soft-silk-saree",
        sku: "JSP-SFK-404",
        name: "Floral Zari Butta Soft Silk Saree",
        price: 1000,
        fabric: "Soft Silk with Zari Butta",
        weave: "Soft Zari Butta Floral Weave",
        border: "Contrast Woven Floral Zari Border",
        blouse: "Contrast Matching Blouse Piece (included in 6.30m)",
        length: "6.30m (with blouse)",
        occasion: "Festive, Wedding Wear",
        care: "Dry Clean Only",
        description:
          "Soft zari butta soft silk saree crafted for a lightweight, effortless drape — ideal for festive and wedding wear. Length: 6.30m (with blouse).",
        poseNote: "Flat-lay full drape & contrast blouse piece — original photo",
        productNote:
          "Soft zari butta, lightweight, festive/wedding wear. Length: 6.30m (with blouse).",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "wedding-collection"],
        colors: [
          {
            id: "olive-green-navy-blue",
            name: "Olive Green & Navy Blue",
            swatchHex: "#5E6334",
            imagePath: "/images/sarees/soft-silk/floral-zari-butta-olive-navy.jpg",
          },
          {
            id: "sage-green-teal-blue",
            name: "Sage Green & Teal Blue",
            swatchHex: "#7A8C72",
            imagePath: "/images/sarees/soft-silk/floral-zari-butta-sage-teal.jpg",
          },
          {
            id: "rani-pink-olive-green",
            name: "Rani Pink & Olive Green",
            swatchHex: "#A81B43",
            imagePath: "/images/sarees/soft-silk/floral-zari-butta-rani-olive.jpg",
          },
        ],
      },
      {
        id: "pallakku-design-soft-silk",
        slug: "pallakku-design-soft-silk-saree",
        sku: "JSP-SFK-405",
        name: "Pallakku Design Soft Silk Saree",
        price: 1000,
        fabric: "Elampillai Direct-Loom Soft Silk",
        weave: "Gold Zari Checks with Pallakku (Palanquin) Motifs",
        border: "Traditional Woven Gold Zari Border",
        blouse: "Matching Soft Silk Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Festive, Wedding Wear",
        care: "Dry clean first wash, gentle cold hand wash after, dry in shade.",
        description:
          "Elampillai direct-loom soft silk saree featuring woven gold zari checks, traditional pallakku motifs, and a grand brocade pallu. Breathable and lightweight for festive and wedding wear.",
        poseNote: "Flat-lay showing gold zari checks, pallakku motifs & brocade pallu — original photo",
        productNote:
          "Elampillai direct-loom soft silk, breathable, festive/wedding wear. Dry clean first wash, gentle cold hand wash after, dry in shade.",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "wedding-collection", "traditional-sarees"],
        colors: [
          {
            id: "emerald-green",
            name: "Emerald Green",
            swatchHex: "#2E6B2C",
            imagePath: "/images/sarees/soft-silk/pallakku-emerald-green.jpg",
          },
          {
            id: "peacock-teal-blue",
            name: "Peacock Teal Blue",
            swatchHex: "#0B6378",
            imagePath: "/images/sarees/soft-silk/pallakku-peacock-teal-blue.jpg",
          },
        ],
      },
    ],
  },

  // 5. STONE WORK
  {
    key: "stone-work",
    folder: "stone-work",
    slug: "stone-work-sarees",
    label: "Stone Work",
    categoryLabel: "Stone Work Saree",
    designs: [
      {
        id: "glory-silk-stone-work",
        slug: "glory-silk-stone-work-saree",
        sku: "JSP-STN-504",
        name: "Glory Silk Stone Work Saree",
        price: 1150,
        fabric: "Lightweight Glory Silk",
        weave: "Shimmering Stone & Sequin Work Stripes",
        border: "Sparkling Embellished Border",
        blouse: "Matching Blouse Piece (included in 6.30 m)",
        length: "6.30 m (with blouse)",
        occasion: "Parties, Festivals & Family Functions",
        care: "Dry Clean Only",
        description:
          "Lightweight Glory Silk fabric with rich finish, shimmering stone/sequin work stripes, sparkling embellished border, and matching blouse piece. Length: 6.30 m (with blouse). Soft drape, ideal for parties, festivals & family functions.",
        poseNote: "Flat-lay showing stone/sequin work stripes & sparkling embellished border — original photo",
        productNote:
          "Lightweight Glory Silk fabric with rich finish, shimmering stone/sequin work stripes, sparkling embellished border, matching blouse piece. Length: 6.30 m (with blouse). Soft drape, ideal for parties, festivals & family functions.",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "silver-grey",
            name: "Silver Grey",
            swatchHex: "#9EA6B0",
            imagePath: "/images/sarees/stone-work/glory-silk-stone-silver-grey.jpg",
          },
          {
            id: "champagne-gold",
            name: "Champagne Gold",
            swatchHex: "#D5CE9B",
            imagePath: "/images/sarees/stone-work/glory-silk-stone-champagne-gold.jpg",
          },
          {
            id: "pastel-mint-green",
            name: "Pastel Mint Green",
            swatchHex: "#A8CFC0",
            imagePath: "/images/sarees/stone-work/glory-silk-stone-pastel-mint-green.jpg",
          },
        ],
      },
    ],
  },

  // 6. PARTY WEAR
  {
    key: "party-wear",
    folder: "party-wear",
    slug: "party-wear-sarees",
    label: "Party Wear",
    categoryLabel: "Party Wear Saree",
    designs: [
      {
        id: "fancy-scallop-cut-embroidery",
        slug: "fancy-scallop-cut-embroidery-saree",
        sku: "JSP-PTY-604",
        name: "Fancy Scallop-Cut Embroidery Saree",
        price: 1000,
        originalPrice: 1999,
        fabric: "Soft Party-Wear Fabric",
        weave: "Scallop-Cut Floral Embroidery (No Print) & All-Over Body Motifs",
        border: "Scallop-Cut Silver Floral Embroidered Border",
        blouse: "Matching Embroidered Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Party Wear, Reception, Evening Festive",
        care: "Dry Clean Only",
        description:
          "Soft party-wear fabric with scallop-cut floral embroidery (no print), all-over body motifs, embroidered pallu with tassels, and matching embroidered blouse piece.",
        poseNote: "Flat-lay showcasing scallop-cut floral embroidery, body motifs & embroidered blouse piece — original photo",
        productNote:
          "Soft party-wear fabric with scallop-cut floral embroidery (no print), all-over body motifs, embroidered pallu with tassels, and matching embroidered blouse piece.",
        isNewArrival: true,
        secondaryCategories: ["embroidery-sarees"],
        colors: [
          {
            id: "wine-maroon",
            name: "Wine Maroon",
            swatchHex: "#5C0B22",
            imagePath: "/images/sarees/party-wear/scallop-embroidery-wine-maroon.jpg",
          },
          {
            id: "peacock-teal-blue",
            name: "Peacock Teal Blue",
            swatchHex: "#0A4A63",
            imagePath: "/images/sarees/party-wear/scallop-embroidery-peacock-teal-blue.jpg",
          },
          {
            id: "rose-pink",
            name: "Rose Pink",
            swatchHex: "#DF8FA0",
            imagePath: "/images/sarees/party-wear/scallop-embroidery-rose-pink.jpg",
          },
        ],
      },
      {
        id: "party-wear-foil-stone-work",
        slug: "party-wear-foil-and-stone-work-saree",
        sku: "JSP-PTY-605",
        name: "Party Wear Foil & Stone Work Saree",
        price: 780,
        originalPrice: 1499,
        fabric: "Soft Cool Party-Wear Fabric",
        weave: "All-Over Foil & Stone Work",
        border: "Refined Decorative Border with Pallu Tassels",
        blouse: "Trending Scallop Work Designer Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Parties, Festivals & Evening Celebrations",
        care: "Dry Clean Only",
        description:
          "Soft cool texture, all-over foil & stone work, trending scallop work blouse, and pallu tassels.",
        poseNote: "Flat-lay showing foil/stone work drape, pallu tassels & scallop work blouse — original photo",
        productNote:
          "Soft cool texture, all-over foil & stone work, trending scallop work blouse, pallu tassels. Offer Price: ₹780 (MRP: ₹1,499).",
        isNewArrival: true,
        secondaryCategories: ["stone-work-sarees"],
        colors: [
          {
            id: "mustard-yellow",
            name: "Mustard Yellow",
            swatchHex: "#E5B71A",
            imagePath: "/images/sarees/party-wear/foil-stone-mustard-yellow.jpg",
          },
          {
            id: "bottle-green",
            name: "Bottle Green",
            swatchHex: "#154728",
            imagePath: "/images/sarees/party-wear/foil-stone-bottle-green.jpg",
          },
          {
            id: "maroon-wine",
            name: "Maroon/Wine",
            swatchHex: "#870E3B",
            imagePath: "/images/sarees/party-wear/foil-stone-maroon-wine.jpg",
          },
          {
            id: "royal-purple-indigo",
            name: "Royal Purple/Indigo",
            swatchHex: "#2F1968",
            imagePath: "/images/sarees/party-wear/foil-stone-royal-purple-indigo.jpg",
          },
        ],
      },
      {
        id: "glossy-scallop-peacock-gimiki-party",
        slug: "soft-glossy-party-wear-saree-scallop-peacock-blouse",
        sku: "JSP-PTY-606",
        name: "Soft Glossy Party Wear Saree (Scallop Peacock & Gimiki Work Blouse)",
        price: 900,
        originalPrice: 1499,
        fabric: "Soft Glossy Shimmer Fabric",
        weave: "Plain Glossy Liquid Drape",
        border: "Fine Clean Satin Edge",
        blouse: "Scallop Peacock & Gimiki Work Designer Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Designer Blouse Piece",
        occasion: "Parties, Receptions, Festive & Evening Celebrations",
        care: "Dry Clean Only",
        description:
          "Soft glossy plain party wear saree paired with an intricately embroidered scallop peacock & gimiki work designer blouse piece. Fluid sheen and effortless drape for parties, receptions & festive evenings.",
        poseNote: "Flat-lay showing glossy draped body & scallop peacock gimiki work blouse — original photo",
        productNote:
          "Soft glossy plain party wear saree with scallop peacock & gimiki work blouse. Price: ₹900 (MRP: ₹1,499).",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "lavender",
            name: "Lavender",
            swatchHex: "#B59AD6",
            imagePath: "/images/sarees/party-wear/glossy-scallop-peacock-lavender.jpg",
          },
          {
            id: "maroon",
            name: "Maroon",
            swatchHex: "#8F142B",
            imagePath: "/images/sarees/party-wear/glossy-scallop-peacock-maroon.jpg",
          },
          {
            id: "pink",
            name: "Pink",
            swatchHex: "#DA7889",
            imagePath: "/images/sarees/party-wear/glossy-scallop-peacock-pink.jpg",
          },
          {
            id: "champagne-gold",
            name: "Champagne Gold",
            swatchHex: "#D5BFA0",
            imagePath: "/images/sarees/party-wear/glossy-scallop-peacock-champagne-gold.jpg",
          },
        ],
      },
    ],
  },

  // 7. WEDDING
  {
    key: "wedding",
    folder: "wedding",
    slug: "wedding-collection",
    label: "Wedding",
    categoryLabel: "Wedding Saree",
    designs: [
      {
        id: "premium-full-jari-subha-muhurtha-pattu",
        slug: "premium-full-jari-subha-muhurtha-pattu-saree",
        sku: "JSP-WDG-704",
        name: "Premium Full Jari Subha Muhurtha Pattu Saree",
        price: 3500,
        fabric: "Full Jari Subha Muhurtha Pattu Silk",
        weave: "Rich Full Jari All-Over Weaving with Floral & Paisley Jacquard Motifs",
        border: "Dual-Tone Light Blue Selvedge with Zari Jacquard Border",
        blouse: "Matching Woven Jacquard Blouse Piece (included in 6.30 m)",
        length: "6.30 m (with blouse)",
        occasion: "Weddings, Muhurtham & Bridal Occasions",
        care: "Dry Clean Only",
        description:
          "Dual-tone Copper Gold & Slate Blue with light blue selvedge. Rich full jari all-over weaving, traditional floral & paisley jacquard motifs, grand running pallu, and matching jacquard blouse piece. Length: 6.30 m (with blouse). Ideal for weddings, Muhurtham & bridal occasions.",
        poseNote: "Showing full jari body, paisley/floral jacquard, running pallu & woven blouse — original photos",
        productNote:
          "Rich full jari all-over weaving, traditional floral & paisley jacquard motifs, grand running pallu, matching jacquard blouse piece. Length: 6.30 m (with blouse). Ideal for weddings, Muhurtham & bridal occasions.",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          {
            id: "copper-gold-slate-blue-body",
            name: "Copper Gold & Slate Blue (Body View)",
            swatchHex: "#C9852C",
            imagePath: "/images/sarees/wedding/subha-muhurtha-body-jacquard.jpg",
          },
          {
            id: "copper-gold-slate-blue-pallu",
            name: "Copper Gold & Slate Blue (Pallu & Blouse View)",
            swatchHex: "#556878",
            imagePath: "/images/sarees/wedding/subha-muhurtha-pallu-blouse.jpg",
          },
        ],
      },
      {
        id: "floral-woven-zari-silk",
        slug: "floral-woven-zari-silk-saree",
        sku: "JSP-WDG-705",
        name: "Floral Woven Zari Silk Saree",
        price: 3000,
        fabric: "Woven Zari Silk",
        weave: "Rich Floral Woven Zari Body",
        border: "Broad Motif Zari Border",
        blouse: "Matching Woven Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Weddings, Receptions & Festive Events",
        care: "Dry Clean Only",
        description:
          "Rich floral woven zari body, broad motif border, detailed pallu, and matching blouse piece. Smooth drape, ideal for weddings, receptions & festive events.",
        poseNote: "Folded showcase highlighting floral zari weave & broad motif border — original photo",
        productNote:
          "Rich floral woven zari body, broad motif border, detailed pallu, matching blouse. Smooth drape, ideal for weddings, receptions & festive events.",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          {
            id: "royal-indigo-antique-gold",
            name: "Royal Indigo & Antique Gold",
            swatchHex: "#2E325C",
            imagePath: "/images/sarees/wedding/floral-woven-zari-royal-indigo-gold.jpg",
          },
          {
            id: "rust-maroon-copper-gold",
            name: "Rust Maroon & Copper Gold",
            swatchHex: "#8C3B34",
            imagePath: "/images/sarees/wedding/floral-woven-zari-rust-maroon-copper.jpg",
          },
          {
            id: "champagne-gold",
            name: "Champagne Gold",
            swatchHex: "#C8A882",
            imagePath: "/images/sarees/wedding/floral-woven-zari-champagne-gold.jpg",
          },
        ],
      },
      {
        id: "traditional-bridal-zari-woven-silk",
        slug: "traditional-bridal-zari-woven-silk-saree",
        sku: "JSP-WDG-706",
        name: "Traditional Bridal Zari Woven Silk Saree",
        price: 1200,
        fabric: "Traditional Bridal Zari Woven Silk",
        weave: "All-Over Self-Woven Zari Floral & Paisley Motifs",
        border: "Grand Broad Contrast Zari Border",
        blouse: "Matching Blouse Piece (included in 6.30 m)",
        length: "6.30 m (matching blouse piece included)",
        occasion: "Weddings, Bridal Occasions & Festive Celebrations",
        care: "Dry Clean Only",
        description:
          "Elegant all-over self-woven zari motifs, rich traditional bridal design, beautiful contrast pallu with intricate zari weaving, grand broad zari border, delicate floral and paisley-inspired patterns, luxurious traditional silk finish, ideal for weddings, bridal occasions, and festive celebrations.",
        poseNote: "Flat-lay displaying all-over zari body, contrast pallu, broad border & folded blouse piece — original photo",
        productNote:
          "All-over self-woven zari motifs, rich contrast pallu with intricate zari weaving, grand broad zari border, delicate floral and paisley-inspired patterns, luxurious traditional silk finish. Length: 6.30 m (matching blouse piece included).",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          {
            id: "royal-purple-emerald-green",
            name: "Royal Purple & Emerald Green",
            swatchHex: "#4B2F8C",
            imagePath: "/images/sarees/wedding/bridal-zari-royal-purple-emerald.jpg",
          },
          {
            id: "crimson-red-emerald-green",
            name: "Crimson Red & Emerald Green",
            swatchHex: "#B8301C",
            imagePath: "/images/sarees/wedding/bridal-zari-crimson-red-emerald.jpg",
          },
          {
            id: "deep-navy-blue-rani-red",
            name: "Deep Navy Blue & Rani Red",
            swatchHex: "#20337A",
            imagePath: "/images/sarees/wedding/bridal-zari-deep-navy-rani-red.jpg",
          },
          {
            id: "peacock-blue-rani-red",
            name: "Peacock Blue & Rani Red",
            swatchHex: "#1E66A8",
            imagePath: "/images/sarees/wedding/bridal-zari-peacock-blue-rani-red.jpg",
          },
        ],
      },
    ],
  },

  // 8. DESIGNER
  {
    key: "designer",
    folder: "designer",
    slug: "designer-sarees",
    label: "Designer",
    categoryLabel: "Designer Saree",
    designs: [
      {
        id: "butterfly-embroidered-zigzag-designer",
        slug: "butterfly-embroidered-zigzag-designer-saree",
        sku: "JSP-DSN-804",
        name: "Butterfly Embroidered Zigzag Designer Saree",
        price: 1000,
        fabric: "Lightweight Soft Designer Fabric",
        weave: "Shimmering Zigzag Embroidery with Sequin Butterfly Motifs",
        border: "Delicate Sequin & Scallop Zari Edging",
        blouse: "Contrast Embroidered Butterfly Blouse Piece (included in 6.30 m)",
        length: "6.30m (with blouse)",
        occasion: "Parties, Festive Celebrations & Evening Occasions",
        care: "Dry Clean Only",
        description:
          "Lightweight designer saree featuring delicate zigzag sequin embroidery lines, shimmering embroidered butterfly motifs across the body, sequin-trimmed border, and a rich contrast embroidered butterfly blouse piece. Length: 6.30m (with blouse).",
        poseNote: "Flat-lay displaying zigzag embroidered body, butterfly motifs & contrast embroidered blouse — original photo",
        productNote:
          "Butterfly embroidered zigzag designer saree with contrast embroidered blouse piece. Length: 6.30m (with blouse).",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "olive-green",
            name: "Olive Green",
            swatchHex: "#5B7A3B",
            imagePath: "/images/sarees/designer/butterfly-zigzag-olive-green.jpg",
          },
          {
            id: "rani-pink",
            name: "Rani Pink",
            swatchHex: "#D94D86",
            imagePath: "/images/sarees/designer/butterfly-zigzag-rani-pink.jpg",
          },
          {
            id: "teal-blue",
            name: "Teal Blue",
            swatchHex: "#3E8690",
            imagePath: "/images/sarees/designer/butterfly-zigzag-teal-blue.jpg",
          },
          {
            id: "haldi-yellow",
            name: "Haldi Yellow",
            swatchHex: "#E8BA0A",
            imagePath: "/images/sarees/designer/butterfly-zigzag-haldi-yellow.jpg",
          },
        ],
      },
      {
        id: "floral-zari-tassel-designer",
        slug: "floral-zari-tassel-designer-saree",
        sku: "JSP-DSN-805",
        name: "Floral Zari Tassel Designer Saree",
        price: 950,
        fabric: "Soft Plain Designer Silk Blend",
        weave: "Rich Solid Drape with Handcrafted Pallu Tassels",
        border: "Clean Contrast Edge with Lush Matching Tassels",
        blouse: "Ivory Floral Zari Embroidered Designer Blouse Piece (included in 6.30 m)",
        length: "6.30m (with blouse)",
        occasion: "Parties, Festive Gatherings & Evening Celebrations",
        care: "Dry Clean Only",
        description:
          "Elegant solid designer saree finished with lush matching pallu tassels and paired with a handcrafted ivory floral zari embroidered scalloped blouse piece. Length: 6.30m (with blouse).",
        poseNote: "Flat-lay displaying matching pallu tassels & ivory floral zari embroidered blouse — original photo",
        productNote:
          "Floral zari tassel designer saree with ivory floral embroidered blouse piece. Length: 6.30m (with blouse).",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "rani-pink",
            name: "Rani Pink",
            swatchHex: "#C70A5C",
            imagePath: "/images/sarees/designer/floral-zari-tassel-rani-pink.jpg",
          },
          {
            id: "peacock-blue",
            name: "Peacock Blue",
            swatchHex: "#007BA7",
            imagePath: "/images/sarees/designer/floral-zari-tassel-peacock-blue.jpg",
          },
          {
            id: "teal-green",
            name: "Teal Green",
            swatchHex: "#066B75",
            imagePath: "/images/sarees/designer/floral-zari-tassel-teal-green.jpg",
          },
        ],
      },
    ],
  },

  // 9. GEORGETTE
  {
    key: "georgette",
    folder: "georgette",
    slug: "georgette-sarees",
    label: "Georgette",
    categoryLabel: "Georgette Saree",
    designs: [
      {
        id: "bright-yellow-checked-viscose-georgette",
        slug: "bright-yellow-checked-viscose-georgette-silk-saree",
        sku: "JSP-GRG-901",
        name: "Bright Yellow Checked Viscose Georgette Silk Saree",
        price: 930,
        originalPrice: 1500,
        fabric: "Elampillai-Woven Viscose Georgette Silk",
        weave: "Soft Breathable Woven Checks",
        border: "Refined Gold Zari Woven Border",
        blouse: "Matching Viscose Georgette Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Festive, Wedding & Daily Wear",
        care: "First wash dry clean; gentle cold hand wash, dry in shade.",
        description:
          "Soft, breathable Elampillai-woven viscose georgette with woven checks & zari border. Ideal for festive, wedding & daily wear. Care: First wash dry clean; gentle cold hand wash, dry in shade.",
        poseNote: "Flat-lay displaying woven checks & zari border — original uploaded photo",
        productNote:
          "Soft, breathable Elampillai-woven viscose georgette with woven checks & zari border. Care: First wash dry clean; gentle cold hand wash, dry in shade.",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "bright-yellow",
            name: "Bright Yellow",
            swatchHex: "#F0C40A",
            imagePath: "/images/sarees/georgette/bright-yellow-checked-viscose-georgette.jpg",
          },
        ],
      },
      {
        id: "georgette-silver-embroidery-pastel-yellow",
        slug: "pastel-yellow-silver-embroidery-georgette-saree",
        sku: "JSP-GRG-902",
        name: "Pastel Yellow Heavy Silver Embroidery Georgette Saree",
        price: 1300,
        fabric: "Premium Lightweight Georgette",
        weave: "Heavy Silver Floral Vine Embroidery",
        border: "Scalloped Silver Embroidered Border",
        blouse: "Heavy Silver Embroidered Blouse Piece (included in 6.30 m)",
        length: "6.30m (with blouse)",
        occasion: "Wedding & Festive Wear",
        care: "Dry Clean Only",
        description:
          "Premium lightweight georgette, heavy silver embroidery, scalloped border, wedding/festive wear. Length: 6.30m (with blouse).",
        poseNote: "Flat-lay displaying heavy silver embroidery, scalloped border & folded embroidered blouse — original photo",
        productNote:
          "Premium lightweight georgette, heavy silver embroidery, scalloped border, wedding/festive wear. Length: 6.30m (with blouse).",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "pastel-yellow",
            name: "Pastel Yellow",
            swatchHex: "#EFE2A6",
            imagePath: "/images/sarees/georgette/georgette-silver-pastel-yellow.jpg",
          },
        ],
      },
      {
        id: "georgette-silver-embroidery-pastel-mint-green",
        slug: "pastel-mint-green-silver-embroidery-georgette-saree",
        sku: "JSP-GRG-903",
        name: "Pastel Mint Green Heavy Silver Embroidery Georgette Saree",
        price: 1300,
        fabric: "Premium Lightweight Georgette",
        weave: "Heavy Silver Floral Vine Embroidery",
        border: "Scalloped Silver Embroidered Border",
        blouse: "Heavy Silver Embroidered Blouse Piece (included in 6.30 m)",
        length: "6.30m (with blouse)",
        occasion: "Wedding & Festive Wear",
        care: "Dry Clean Only",
        description:
          "Premium lightweight georgette, heavy silver embroidery, scalloped border, wedding/festive wear. Length: 6.30m (with blouse).",
        poseNote: "Flat-lay displaying heavy silver embroidery, scalloped border & folded embroidered blouse — original photo",
        productNote:
          "Premium lightweight georgette, heavy silver embroidery, scalloped border, wedding/festive wear. Length: 6.30m (with blouse).",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "pastel-mint-green",
            name: "Pastel Mint Green",
            swatchHex: "#C5DCA6",
            imagePath: "/images/sarees/georgette/georgette-silver-pastel-mint-green.jpg",
          },
        ],
      },
      {
        id: "georgette-silver-embroidery-deep-bottle-green",
        slug: "deep-bottle-green-silver-embroidery-georgette-saree",
        sku: "JSP-GRG-904",
        name: "Deep Bottle Green Heavy Silver Embroidery Georgette Saree",
        price: 1300,
        fabric: "Premium Lightweight Georgette",
        weave: "Heavy Silver Floral Motifs & Stone Scatter",
        border: "Wide Scalloped Silver Embroidered Border",
        blouse: "Heavy Silver Embroidered Blouse Piece & Matching Belt (included in 6.30 m)",
        length: "6.30m (with blouse)",
        occasion: "Wedding & Festive Wear",
        care: "Dry Clean Only",
        description:
          "Premium lightweight georgette, heavy silver embroidery, scalloped border, wedding/festive wear. Length: 6.30m (with blouse).",
        poseNote: "Flat-lay displaying heavy silver embroidery, scalloped border, embroidered blouse & waist belt — original photo",
        productNote:
          "Premium lightweight georgette, heavy silver embroidery, scalloped border, wedding/festive wear. Length: 6.30m (with blouse).",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "deep-bottle-green",
            name: "Deep Bottle Green",
            swatchHex: "#1E3818",
            imagePath: "/images/sarees/georgette/georgette-silver-deep-bottle-green.jpg",
          },
        ],
      },
    ],
  },

  // 10. DAILY WEAR
  {
    key: "daily-wear",
    folder: "daily-wear",
    slug: "daily-wear-sarees",
    label: "Daily Wear",
    categoryLabel: "Daily Wear Saree",
    designs: [
      {
        id: "daily-wear-crepe-silk-dwcs23",
        slug: "daily-wear-crepe-silk-saree",
        sku: "DWCS23",
        name: "Daily Wear Crepe Silk Saree",
        price: 549,
        originalPrice: 900,
        fabric: "Handloom Crepe Silk (Weight: 800g)",
        weave: "Soft Breathable Crepe Silk with Rich Drape",
        border: "Detailed Printed Traditional Border",
        blouse: "Matching Crepe Silk Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Daily Wear, Office & Fancy Casual",
        care: "Dry clean first wash, gentle cold hand wash after.",
        description:
          "Soft, breathable handloom crepe silk saree with rich drape and detailed border. Weight: 800g. Stock: 1 left. Dry clean first wash, gentle cold hand wash after.",
        poseNote: "Flat-lay displaying rich drape & detailed border — original uploaded photo",
        priceNote: "1 left · 800g",
        productNote:
          "SKU: DWCS23 | Weight: 800g | Stock: 1 left. Dry clean first wash, gentle cold hand wash after.",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "maroon-green",
            name: "Maroon & Green",
            swatchHex: "#7C1820",
            imagePath: "/images/sarees/daily-wear/crepe-silk-maroon-green.jpg",
          },
          {
            id: "sky-blue-multi-stripe",
            name: "Sky Blue Multi-Stripe",
            swatchHex: "#4AA4E8",
            imagePath: "/images/sarees/daily-wear/crepe-silk-sky-blue-multi-stripe.jpg",
          },
          {
            id: "dark-emerald-green",
            name: "Dark Emerald Green",
            swatchHex: "#1E4B3B",
            imagePath: "/images/sarees/daily-wear/crepe-silk-dark-emerald-green.jpg",
          },
          {
            id: "leaf-green-abstract",
            name: "Leaf Green Abstract",
            swatchHex: "#5C9E3A",
            imagePath: "/images/sarees/daily-wear/crepe-silk-leaf-green-abstract.jpg",
          },
        ],
      },
      {
        id: "daily-wear-crepe-silk-offer",
        slug: "daily-wear-crepe-silk-offer-saree",
        sku: "DWCS-OFFER",
        name: "Daily Wear Crepe Silk Saree",
        price: 600,
        fabric: "Handloom Crepe Silk",
        weave: "Soft Breathable Crepe Silk with Rich Drape",
        border: "Detailed Geometric / Temple Border",
        blouse: "Matching Crepe Silk Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Daily Wear, Office & Offer Saree Collection",
        care: "Dry clean first wash, gentle cold hand wash after.",
        description:
          "Offer Saree Collection — Soft, breathable handloom crepe silk saree with rich drape and detailed border. Dry clean first wash, gentle cold hand wash after.",
        poseNote: "Folded showcase displaying crepe silk drape, detailed border & matching folded blouse piece — original photo",
        priceNote: "Offer Saree Collection",
        productNote:
          "Offer Saree Collection. Dry clean first wash, gentle cold hand wash after.",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "royal-blue-turquoise-border",
            name: "Royal Blue with Turquoise Border",
            swatchHex: "#15328A",
            imagePath: "/images/sarees/daily-wear/crepe-offer-royal-blue-turquoise.jpg",
          },
          {
            id: "peach-orange-dark-brown-temple-border",
            name: "Peach Orange with Dark Brown Temple Border",
            swatchHex: "#F09042",
            imagePath: "/images/sarees/daily-wear/crepe-offer-peach-orange-brown-temple.jpg",
          },
        ],
      },
    ],
  },

  // 11. EMBROIDERY
  {
    key: "embroidery",
    folder: "embroidery",
    slug: "embroidery-sarees",
    label: "Embroidery",
    categoryLabel: "Embroidery Saree",
    designs: [
      {
        id: "christmas-special-crush-embroidery",
        slug: "christmas-special-crush-saree-with-embroidery-blouse",
        sku: "JSP-EMB-101",
        name: "Christmas Special Crush Saree with Embroidery Blouse",
        price: 680,
        fabric: "Soft Crush Fabric",
        weave: "Textured Crush Drape with Matching Pallu Tassels",
        border: "Refined Scalloped Edge with Hand-Tied Tassels",
        blouse: "Contrast Heavy Embroidery Blouse Piece (included in 6.30m)",
        length: "6.30m (with blouse)",
        occasion: "Christmas Special & Embroidery Collection",
        care: "Dry Clean Only",
        description:
          "Christmas Special Crush Saree with matching pallu tassels and a rich contrast embroidered blouse piece. Length: 6.30m (with blouse).",
        poseNote: "Flat-lay displaying crush drape, matching tassels & contrast embroidered blouse — original photo",
        productNote:
          "Christmas Special Crush Saree with Embroidery Blouse. Length: 6.30m (with blouse). Listed exclusively under Embroidery Sarees.",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "rose-coral",
            name: "Rose Coral",
            swatchHex: "#C86464",
            imagePath: "/images/sarees/embroidery/christmas-crush-rose-coral.jpg",
          },
          {
            id: "olive-green",
            name: "Olive Green",
            swatchHex: "#6E8248",
            imagePath: "/images/sarees/embroidery/christmas-crush-olive-green.jpg",
          },
          {
            id: "lavender",
            name: "Lavender",
            swatchHex: "#7A5B92",
            imagePath: "/images/sarees/embroidery/christmas-crush-lavender.jpg",
          },
        ],
      },
    ],
  },

  // 12. TRADITIONAL
  {
    key: "traditional",
    folder: "traditional",
    slug: "traditional-sarees",
    label: "Traditional",
    categoryLabel: "Traditional Saree",
    designs: [
      {
        id: "traditional-kalamkari-cotton",
        slug: "traditional-kalamkari-cotton-saree",
        sku: "JSP-TRD-1201",
        name: "Traditional Kalamkari Cotton Saree",
        price: 800,
        fabric: "Soft Kalamkari Cotton",
        weave: "Traditional Hand-Block Style Kalamkari Art Print",
        border: "Ornate Kalamkari Illustrated Border & Pallu",
        blouse: "Matching Kalamkari Blouse Piece (included)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Traditional, Festive, Temple Visit & Cultural Events",
        care: "Dry clean first wash, gentle cold hand wash after, dry in shade.",
        description:
          "Traditional Kalamkari cotton saree featuring intricate folk art, floral vines, peacock trees, and village motifs with a detailed illustrated pallu and border. Care: Dry clean first wash.",
        poseNote: "Flat-lay displaying Kalamkari body print, border & illustrated pallu — original photo",
        productNote:
          "Dry clean first wash. Listed exclusively under Traditional Sarees (excluded from Cotton Sarees).",
        isNewArrival: true,
        secondaryCategories: [],
        colors: [
          {
            id: "plum-maroon-floral",
            name: "Plum Maroon Floral",
            swatchHex: "#5B2C38",
            imagePath: "/images/sarees/traditional/kalamkari-plum-maroon-floral.jpg",
          },
          {
            id: "terracotta-red-folk-art",
            name: "Terracotta Red Folk Art",
            swatchHex: "#B03E2E",
            imagePath: "/images/sarees/traditional/kalamkari-terracotta-red-folk-art.jpg",
          },
          {
            id: "parrot-green-peacock-tree",
            name: "Parrot Green Peacock Tree",
            swatchHex: "#1E7C3E",
            imagePath: "/images/sarees/traditional/kalamkari-parrot-green-peacock-tree.jpg",
          },
          {
            id: "royal-violet-figure-pallu",
            name: "Royal Violet Figure Pallu",
            swatchHex: "#4B2E83",
            imagePath: "/images/sarees/traditional/kalamkari-royal-violet-figure-pallu.jpg",
          },
          {
            id: "forest-green-village-print",
            name: "Forest Green Village Print",
            swatchHex: "#2C4B38",
            imagePath: "/images/sarees/traditional/kalamkari-forest-green-village-print.jpg",
          },
        ],
      },
    ],
  },
];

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
  colors: [EditableColorSpec, EditableColorSpec, EditableColorSpec];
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
        id: "cotton-01",
        slug: "handloom-cotton-saree",
        sku: "JSP-CTN-101",
        name: "Handloom Selvedge Cotton Saree",
        price: 1299,
        originalPrice: 1699,
        fabric: "100% Soft Handloom Cotton",
        weave: "Plain Breathable Weave with Striped Pallu",
        border: "Fine Woven Temple Selvedge Border",
        blouse: "Matching Cotton Blouse Piece (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Office, Summer Daytime, Casual Festive",
        care: "Gentle Hand Wash",
        description:
          "Crisp, airy handloom cotton saree crafted for breathable all-day comfort and effortless grace with a fine woven selvedge border and striped pallu.",
        poseNote: "Front three-quarter pose holding pallu edge",
        isNewArrival: true,
        isBestSeller: true,
        secondaryCategories: ["daily-wear-sarees"],
        colors: [
          { id: "cobalt-blue", name: "Cobalt Blue", swatchHex: "#1E54B8" },
          { id: "terracotta-rust", name: "Terracotta Rust", swatchHex: "#B84A32" },
          { id: "sage-green", name: "Sage Green", swatchHex: "#5E7F6B" },
        ],
      },
      {
        id: "cotton-02",
        slug: "festive-zari-cotton-saree",
        sku: "JSP-CTN-102",
        name: "Festive Zari Border Cotton Saree",
        price: 1599,
        originalPrice: 2099,
        fabric: "Mercerised Cotton Silk Blend",
        weave: "Fine Woven Butti & Satin Zari Edge",
        border: "Slender Antique Gold Zari Border",
        blouse: "Matching Cotton Blouse Piece (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Daytime Puja, Family Brunch, Work Festive",
        care: "Gentle Hand Wash / Dry Clean",
        description:
          "Elevated mercerised cotton saree finished with subtle woven motifs and a refined antique gold border tailored for warm daytime gatherings.",
        poseNote: "Side-angle turn showcasing flowing woven pallu",
        isNewArrival: true,
        secondaryCategories: ["daily-wear-sarees", "traditional-sarees"],
        colors: [
          { id: "emerald-green", name: "Emerald Green", swatchHex: "#146B4F" },
          { id: "mustard-ochre", name: "Mustard Ochre", swatchHex: "#C48F26" },
          { id: "rose-pink", name: "Rose Pink", swatchHex: "#C25975" },
        ],
      },
      {
        id: "cotton-03",
        slug: "everyday-breathable-cotton-saree",
        sku: "JSP-CTN-103",
        name: "Everyday Breathable Cotton Saree",
        price: 1199,
        originalPrice: 1599,
        fabric: "Combed Handloom Cotton",
        weave: "Lightweight Airy Texture",
        border: "Minimal Tonal Embroidered Border",
        blouse: "Contrast Cotton Blouse Piece (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Daily Wear, Office, Travel",
        care: "Cold Hand Wash",
        description:
          "Effortlessly soft everyday cotton saree offering clean crisp pleats and refined minimal borders suited for workdays and casual outings.",
        poseNote: "Modern straight editorial stance with clean pleats",
        secondaryCategories: ["daily-wear-sarees"],
        colors: [
          { id: "deep-indigo", name: "Deep Indigo", swatchHex: "#243E7A" },
          { id: "wine-plum", name: "Wine Plum", swatchHex: "#6E2647" },
          { id: "olive-moss", name: "Olive Moss", swatchHex: "#52663D" },
        ],
      },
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
        id: "banarasi-01",
        slug: "banarasi-silk-saree",
        sku: "JSP-BNR-201",
        name: "Banarasi Royal Brocade Saree",
        price: 2499,
        originalPrice: 3299,
        fabric: "Pure Blend Banarasi Silk",
        weave: "All-over Gold Zari Floral Jaal",
        border: "Broad Woven Antique Gold Zari Border",
        blouse: "Matching Unstitched Brocade Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Wedding, Festive, Reception",
        care: "Dry Clean Only",
        description:
          "Rich Banarasi silk saree adorned with all-over metallic gold zari floral jaal brocade and a statement paisley woven pallu for cherished occasions.",
        poseNote: "Regal front portrait displaying floral zari pallu",
        isNewArrival: true,
        isBestSeller: true,
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          { id: "emerald-green", name: "Emerald Green", swatchHex: "#0B7A53" },
          { id: "royal-red", name: "Royal Red", swatchHex: "#9E1B32" },
          { id: "royal-purple", name: "Royal Purple", swatchHex: "#5C2282" },
        ],
      },
      {
        id: "banarasi-02",
        slug: "banarasi-zari-jaal-saree",
        sku: "JSP-BNR-202",
        name: "Banarasi Zari Jaal Heritage Saree",
        price: 2899,
        originalPrice: 3699,
        fabric: "Banarasi Katan Silk Blend",
        weave: "Dense Paisley & Floral Zari Jaal",
        border: "Classic Varanasi Brocade Border",
        blouse: "Matching Woven Zari Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Festive, Reception, Engagement",
        care: "Dry Clean Only",
        description:
          "Graceful Banarasi katan-blend drape with intricate gold floral trellis motifs and a richly woven paisley pallu designed to catch evening light.",
        poseNote: "Smiling angled pose showing woven paisley pallu",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "wedding-collection"],
        colors: [
          { id: "royal-plum", name: "Royal Plum", swatchHex: "#6B226E" },
          { id: "crimson-maroon", name: "Crimson Maroon", swatchHex: "#8A1628" },
          { id: "peacock-teal", name: "Peacock Teal", swatchHex: "#0A6B78" },
        ],
      },
      {
        id: "banarasi-03",
        slug: "banarasi-kadwa-silk-saree",
        sku: "JSP-BNR-203",
        name: "Banarasi Kadwa Silk Saree",
        price: 3199,
        originalPrice: 4099,
        fabric: "Kadwa Zari Silk Blend",
        weave: "Heirloom Butti & Checked Zari Pallu",
        border: "Broad Metallic Gold Temple Edge",
        blouse: "Matching Silk Blouse Piece (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Wedding, Traditional Celebrations",
        care: "Dry Clean Only",
        description:
          "Statement kadwa-style silk weave combining scattered metallic gold butti with a structured checked zari pallu finished with delicate tassels.",
        poseNote: "Poised three-quarter stance displaying full border",
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          { id: "deep-teal", name: "Deep Teal", swatchHex: "#086B6E" },
          { id: "rani-pink", name: "Rani Pink", swatchHex: "#B51E5F" },
          { id: "midnight-navy", name: "Midnight Navy", swatchHex: "#1B3066" },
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
        id: "kanchipuram-01",
        slug: "kanchipuram-silk-saree",
        sku: "JSP-KNC-301",
        name: "Kanchipuram Temple Zari Saree",
        price: 3899,
        originalPrice: 4899,
        fabric: "Kanchipuram Silk Blend",
        weave: "Handloom Zari Butti & Checked Pallu",
        border: "Wide Metallic Gold Temple Zari Border",
        blouse: "Matching Silk Blouse Piece (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Muhurtham, Temple Festive, Wedding",
        care: "Dry Clean Only",
        description:
          "Classic South Indian Kanchipuram silk saree woven with delicate teardrop zari motifs, a wide traditional gold temple border, and a grand checked pallu.",
        poseNote: "South Indian three-quarter pose highlighting temple zari",
        isNewArrival: true,
        isBestSeller: true,
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          { id: "peacock-blue", name: "Peacock Blue", swatchHex: "#006B8E" },
          { id: "maroon-crimson", name: "Maroon Crimson", swatchHex: "#6E1A2C" },
          { id: "mustard-gold", name: "Mustard Gold", swatchHex: "#C79424" },
        ],
      },
      {
        id: "kanchipuram-02",
        slug: "kanchipuram-korvai-heritage-saree",
        sku: "JSP-KNC-302",
        name: "Kanchipuram Korvai Heritage Saree",
        price: 4299,
        originalPrice: 5299,
        fabric: "Pure Feel Kanchipuram Silk",
        weave: "Rich Zari Jaal & Korvai Border",
        border: "Antique Gold Heritage Temple Border",
        blouse: "Matching Zari Border Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Muhurtham, Bridal Trousseau, Puja",
        care: "Dry Clean Only",
        description:
          "Opulent korvai-inspired Kanchipuram silk drape accented with dense heirloom gold motifs and a majestic wide woven border.",
        poseNote: "Regal mirrored portrait with draped pallu",
        isBestSeller: true,
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          { id: "royal-violet", name: "Royal Violet", swatchHex: "#5B2D8A" },
          { id: "emerald-green", name: "Emerald Green", swatchHex: "#0E6E4F" },
          { id: "vermilion-red", name: "Vermilion Red", swatchHex: "#B0222E" },
        ],
      },
      {
        id: "kanchipuram-03",
        slug: "kanchipuram-peacock-butti-saree",
        sku: "JSP-KNC-303",
        name: "Kanchipuram Peacock Butti Saree",
        price: 3699,
        originalPrice: 4599,
        fabric: "Soft Lustre Kanchipuram Silk",
        weave: "Scattered Zari Butti & Solid Sheen",
        border: "Medium Gold Zari Classic Border",
        blouse: "Matching Silk Blouse Piece (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Festive, Temple Visit, Family Celebration",
        care: "Dry Clean Only",
        description:
          "Graceful silk saree pairing luminous jewel tones with delicate gold peacock-inspired butti and a fluid zari-trimmed pallu.",
        poseNote: "Graceful side drape showcasing flowing pallu sheen",
        secondaryCategories: ["silk-sarees"],
        colors: [
          { id: "sapphire-blue", name: "Sapphire Blue", swatchHex: "#1848A0" },
          { id: "deep-wine", name: "Deep Wine", swatchHex: "#681D3B" },
          { id: "bronze-olive", name: "Bronze Olive", swatchHex: "#6E6A28" },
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
        id: "soft-silk-01",
        slug: "soft-silk-saree",
        sku: "JSP-SFK-401",
        name: "Soft Silk Zari Butti Saree",
        price: 2199,
        originalPrice: 2899,
        fabric: "Pure Feel Soft Silk",
        weave: "Fine Antique Zari Butti Weave",
        border: "Slender Woven Zari Selvedge",
        blouse: "Matching Soft Silk Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Festive, Engagement, Evening Puja",
        care: "Dry Clean Only",
        description:
          "Featherlight butter-soft silk saree featuring subtle antique gold butti dots and a smooth graceful fall ideal for effortless all-day draping.",
        poseNote: "Relaxed side-turned drape highlighting fluid fall",
        isNewArrival: true,
        isBestSeller: true,
        secondaryCategories: ["silk-sarees", "organza-sarees"],
        colors: [
          { id: "royal-violet", name: "Royal Violet", swatchHex: "#6A3FA0" },
          { id: "dusty-rose", name: "Dusty Rose", swatchHex: "#B86B7D" },
          { id: "sage-teal", name: "Sage Teal", swatchHex: "#3D7E78" },
        ],
      },
      {
        id: "soft-silk-02",
        slug: "soft-silk-pearl-border-saree",
        sku: "JSP-SFK-402",
        name: "Soft Silk Scallop Border Saree",
        price: 2399,
        originalPrice: 3099,
        fabric: "Lustrous Satin Soft Silk",
        weave: "Fluid Satin Drape with Embroidered Edge",
        border: "Delicate Scalloped Zari Border",
        blouse: "Matching Sleeveless/Short-Sleeve Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Cocktail, Reception, Modern Festive",
        care: "Dry Clean Only",
        description:
          "Liquid-soft satin silk drape accented with a graceful scalloped metallic border for luminous modern elegance.",
        poseNote: "Editorial front stance with poised raised hand",
        isNewArrival: true,
        secondaryCategories: ["silk-sarees", "chiffon-sarees"],
        colors: [
          { id: "teal-lagoon", name: "Teal Lagoon", swatchHex: "#0D7A7E" },
          { id: "berry-magenta", name: "Berry Magenta", swatchHex: "#9E2A64" },
          { id: "slate-blue", name: "Slate Blue", swatchHex: "#3A5F8F" },
        ],
      },
      {
        id: "soft-silk-03",
        slug: "soft-silk-classic-weave-saree",
        sku: "JSP-SFK-403",
        name: "Soft Silk Classic Weave Saree",
        price: 2099,
        originalPrice: 2799,
        fabric: "Lightweight Soft Silk Blend",
        weave: "Teardrop Zari Motifs & Checked Pallu",
        border: "Classic Woven Antique Gold Border",
        blouse: "Matching Soft Silk Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Family Function, Festive, Temple Visit",
        care: "Dry Clean Only",
        description:
          "Airy classic soft silk saree combining timeless zari teardrop motifs with a comfortable weightless drape.",
        poseNote: "Close-framed studio pose showing zari weave",
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          { id: "royal-indigo", name: "Royal Indigo", swatchHex: "#324C99" },
          { id: "ruby-rose", name: "Ruby Rose", swatchHex: "#A62646" },
          { id: "emerald-mint", name: "Emerald Mint", swatchHex: "#1C7E63" },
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
        id: "stone-work-01",
        slug: "stone-work-saree",
        sku: "JSP-STN-501",
        name: "Celestial Stone Work Saree",
        price: 2999,
        originalPrice: 3899,
        fabric: "Flowing Georgette",
        weave: "Hand-Set Crystal Stone Scatter",
        border: "Scalloped Silver-Stone Embroidered Border",
        blouse: "Matching Stone-Trimmed Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Evening Party, Reception, Sangeet",
        care: "Dry Clean Only",
        description:
          "Shimmering evening georgette saree generously accented with hand-placed sparkling crystals along the body and scalloped pallu edge.",
        poseNote: "Evening three-quarter portrait catching sparkle",
        isNewArrival: true,
        isBestSeller: true,
        secondaryCategories: ["georgette-sarees", "embroidery-sarees"],
        colors: [
          { id: "royal-blue", name: "Royal Blue", swatchHex: "#1E4399" },
          { id: "emerald-sparkle", name: "Emerald Sparkle", swatchHex: "#0F6E57" },
          { id: "wine-shimmer", name: "Wine Shimmer", swatchHex: "#6E1E42" },
        ],
      },
      {
        id: "stone-work-02",
        slug: "crystal-lattice-stone-saree",
        sku: "JSP-STN-502",
        name: "Crystal Lattice Stone Work Saree",
        price: 3299,
        originalPrice: 4199,
        fabric: "Luxury Sheer Georgette",
        weave: "Fine Beaded Scatter & Flowing Pallu",
        border: "Ornate Scalloped Crystal Border",
        blouse: "Matching Embroidered Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Reception, Cocktail, Festive Evening",
        care: "Dry Clean Only",
        description:
          "Effortlessly radiant sheer georgette saree featuring cascading crystal-stone highlights and a deeply scalloped embroidered border.",
        poseNote: "Side-turn silhouette showcasing sweeping pallu",
        isBestSeller: true,
        secondaryCategories: ["georgette-sarees", "embroidery-sarees"],
        colors: [
          { id: "deep-emerald", name: "Deep Emerald", swatchHex: "#0B6B52" },
          { id: "amethyst-purple", name: "Amethyst Purple", swatchHex: "#692C85" },
          { id: "midnight-sapphire", name: "Midnight Sapphire", swatchHex: "#1C305E" },
        ],
      },
      {
        id: "stone-work-03",
        slug: "diamond-border-stone-saree",
        sku: "JSP-STN-503",
        name: "Diamond Border Stone Work Saree",
        price: 2799,
        originalPrice: 3599,
        fabric: "Soft Chiffon Georgette",
        weave: "Delicate Tonal Motifs & Crystal Trim",
        border: "Refined Scalloped Stone Border",
        blouse: "Tailored Elbow-Sleeve Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Evening Dinner, Festive Party, Engagement",
        care: "Dry Clean Only",
        description:
          "Contemporary stone-work silhouette uniting understated tonal floral embroidery with delicate sparkling edges.",
        poseNote: "Minimal front editorial pose with neat drape",
        secondaryCategories: ["chiffon-sarees", "embroidery-sarees"],
        colors: [
          { id: "peacock-teal", name: "Peacock Teal", swatchHex: "#0A6C7A" },
          { id: "crimson-garnet", name: "Crimson Garnet", swatchHex: "#8C1A33" },
          { id: "plum-violet", name: "Plum Violet", swatchHex: "#5A246B" },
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
        id: "party-wear-01",
        slug: "party-wear-saree",
        sku: "JSP-PTY-601",
        name: "Evening Star Party Wear Saree",
        price: 2699,
        originalPrice: 3499,
        fabric: "Satin Georgette",
        weave: "Luminous Liquid Sheen",
        border: "Metallic Zari & Sequin Scalloped Border",
        blouse: "Matching Evening Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Cocktail, Reception, Party Evening",
        care: "Dry Clean Only",
        description:
          "Statement satin-georgette party wear saree rendered in luminous jewel hues with a delicate sequin-scalloped evening border.",
        poseNote: "Mirrored modern editorial pose with loose curls",
        isNewArrival: true,
        isBestSeller: true,
        secondaryCategories: ["chiffon-sarees", "georgette-sarees"],
        colors: [
          { id: "emerald-teal", name: "Emerald Teal", swatchHex: "#0D7A72" },
          { id: "champagne-rose", name: "Champagne Rose", swatchHex: "#BA7D82" },
          { id: "midnight-blue", name: "Midnight Blue", swatchHex: "#1A2F5C" },
        ],
      },
      {
        id: "party-wear-02",
        slug: "reception-shimmer-party-saree",
        sku: "JSP-PTY-602",
        name: "Reception Shimmer Party Saree",
        price: 2899,
        originalPrice: 3799,
        fabric: "Georgette Shimmer Blend",
        weave: "Micro-Crystal Scatter & Sheer Pallu",
        border: "Glamorous Scalloped Bead Border",
        blouse: "Matching Fitted Party Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Reception, Sangeet, Evening Celebration",
        care: "Dry Clean Only",
        description:
          "Dazzling reception saree designed with micro-crystal shimmer across a fluid georgette drape for effortless movement.",
        poseNote: "Mirrored glamour pose highlighting shoulder drape",
        secondaryCategories: ["georgette-sarees", "organza-sarees"],
        colors: [
          { id: "magenta-plum", name: "Magenta Plum", swatchHex: "#9A1E62" },
          { id: "royal-sapphire", name: "Royal Sapphire", swatchHex: "#1E4694" },
          { id: "jade-emerald", name: "Jade Emerald", swatchHex: "#0F7558" },
        ],
      },
      {
        id: "party-wear-03",
        slug: "cocktail-sequin-border-saree",
        sku: "JSP-PTY-603",
        name: "Cocktail Sequin Border Saree",
        price: 3099,
        originalPrice: 3999,
        fabric: "Pure-Feel Designer Georgette",
        weave: "Fine Sparkling Sequin Trim",
        border: "Intricate Scalloped Couture Border",
        blouse: "Matching Designer Blouse Piece (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Cocktail Night, Festive Party, Dinner",
        care: "Dry Clean Only",
        description:
          "Refined cocktail saree pairing sleek flowing pleats with a softly scalloped sequin-and-bead border.",
        poseNote: "Mirrored full-length sweeping pallu pose",
        secondaryCategories: ["chiffon-sarees", "embroidery-sarees"],
        colors: [
          { id: "cobalt-sapphire", name: "Cobalt Sapphire", swatchHex: "#204CA8" },
          { id: "burgundy-wine", name: "Burgundy Wine", swatchHex: "#6E1834" },
          { id: "forest-teal", name: "Forest Teal", swatchHex: "#0F5C58" },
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
        id: "wedding-01",
        slug: "bridal-wedding-saree",
        sku: "JSP-WDG-701",
        name: "Bridal Heirloom Wedding Saree",
        price: 5499,
        originalPrice: 6999,
        fabric: "Rich Bridal Silk Brocade",
        weave: "Dense Antique Gold Floral Jaal",
        border: "Grand Bridal Woven Gold Zari Border",
        blouse: "Matching Embroidered Bridal Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Wedding, Muhurtham, Bridal Reception",
        care: "Dry Clean Only",
        description:
          "Auspicious bridal heirloom saree densely woven with antique gold floral zari jaal and a grand ceremonial pallu crafted for wedding moments.",
        poseNote: "Classic radiant front bridal stance",
        isNewArrival: true,
        isBestSeller: true,
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          { id: "royal-emerald", name: "Royal Emerald", swatchHex: "#0B6E4A" },
          { id: "bridal-red", name: "Bridal Red", swatchHex: "#A1162B" },
          { id: "royal-magenta", name: "Royal Magenta", swatchHex: "#9E1A5C" },
        ],
      },
      {
        id: "wedding-02",
        slug: "muhurtham-zari-brocade-saree",
        sku: "JSP-WDG-702",
        name: "Muhurtham Zari Brocade Saree",
        price: 5899,
        originalPrice: 7499,
        fabric: "Heritage Bridal Brocade Silk",
        weave: "All-over Gold Zari Medallion Weave",
        border: "Wide Royal Zari Heritage Border",
        blouse: "Matching Heavy Brocade Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Muhurtham, Wedding Ceremony, Trousseau",
        care: "Dry Clean Only",
        description:
          "Ceremonial muhurtham silk brocade framed with wide metallic zari borders and intricate heirloom pallu weaving.",
        poseNote: "Closer regal bridal portrait with jasmine bun",
        isBestSeller: true,
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          { id: "deep-purple", name: "Deep Purple", swatchHex: "#5A1E7A" },
          { id: "sindoor-crimson", name: "Sindoor Crimson", swatchHex: "#A81B2C" },
          { id: "peacock-blue", name: "Peacock Blue", swatchHex: "#005F78" },
        ],
      },
      {
        id: "wedding-03",
        slug: "grand-reception-bridal-saree",
        sku: "JSP-WDG-703",
        name: "Grand Reception Bridal Saree",
        price: 5199,
        originalPrice: 6599,
        fabric: "Pure Feel Bridal Silk",
        weave: "Temple Butti & Grand Checked Zari Pallu",
        border: "Opulent Gold Temple Bridal Border",
        blouse: "Matching Silk Bridal Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Reception, Engagement, Bridal Trousseau",
        care: "Dry Clean Only",
        description:
          "Timeless bridal silk saree radiating metallic gold sheen with classic temple borders and a grand ceremonial pallu.",
        poseNote: "Closer sculptural portrait highlighting zari border",
        secondaryCategories: ["silk-sarees", "traditional-sarees"],
        colors: [
          { id: "deep-peacock", name: "Deep Peacock", swatchHex: "#005A6B" },
          { id: "ruby-maroon", name: "Ruby Maroon", swatchHex: "#7A162A" },
          { id: "rani-rose", name: "Rani Rose", swatchHex: "#B21E5A" },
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
        id: "designer-01",
        slug: "designer-saree",
        sku: "JSP-DSN-801",
        name: "Designer Crystal Border Saree",
        price: 3499,
        originalPrice: 4499,
        fabric: "Luxury Designer Organza-Georgette",
        weave: "Tonal Thread Motifs & Scalloped Edge",
        border: "Hand-Embroidered Scalloped Crystal Border",
        blouse: "Tailored Elbow-Sleeve Designer Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Reception, Engagement, Couture Festive",
        care: "Dry Clean Only",
        description:
          "Contemporary couture saree blending structured pleats with delicate tonal motifs and crisp scalloped crystal-embroidered finishing.",
        poseNote: "Sleek modern portrait with sculpted pleats",
        isNewArrival: true,
        isBestSeller: true,
        secondaryCategories: ["organza-sarees", "embroidery-sarees"],
        colors: [
          { id: "teal-emerald", name: "Teal Emerald", swatchHex: "#0D7A72" },
          { id: "dusty-pink", name: "Dusty Pink", swatchHex: "#B97D88" },
          { id: "navy-slate", name: "Navy Slate", swatchHex: "#1E3460" },
        ],
      },
      {
        id: "designer-02",
        slug: "couture-scallop-designer-saree",
        sku: "JSP-DSN-802",
        name: "Couture Scallop Designer Saree",
        price: 3799,
        originalPrice: 4799,
        fabric: "Designer Silk Georgette",
        weave: "Refined Beadwork & Sheer Cascading Pallu",
        border: "Artisanal Scalloped Zari-Bead Border",
        blouse: "Matching Couture Blouse Piece (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Cocktail, Sangeet, Evening Reception",
        care: "Dry Clean Only",
        description:
          "Fluid couture saree highlighted by shimmering hand-worked beaded scallops and graceful architectural drape.",
        poseNote: "Closer couture framing highlighting border craft",
        secondaryCategories: ["chiffon-sarees", "embroidery-sarees"],
        colors: [
          { id: "plum-violet", name: "Plum Violet", swatchHex: "#6D297D" },
          { id: "cerulean-blue", name: "Cerulean Blue", swatchHex: "#1D639E" },
          { id: "forest-emerald", name: "Forest Emerald", swatchHex: "#14694C" },
        ],
      },
      {
        id: "designer-03",
        slug: "contemporary-drape-designer-saree",
        sku: "JSP-DSN-803",
        name: "Contemporary Drape Designer Saree",
        price: 3299,
        originalPrice: 4199,
        fabric: "Soft Designer Georgette",
        weave: "Minimal Micro-Crystal Embroidery",
        border: "Modern Scalloped Metallic Trim",
        blouse: "Matching Fitted Designer Blouse (0.8m)",
        length: "5.5 m Saree + 0.8 m Blouse Piece",
        occasion: "Party Evening, Modern Festive, Dinner",
        care: "Dry Clean Only",
        description:
          "Minimalist modern designer saree offering crisp scalloped finishing and understated shimmer across refined jewel shades.",
        poseNote: "Closer mirrored pose emphasizing border sparkle",
        secondaryCategories: ["georgette-sarees", "organza-sarees"],
        colors: [
          { id: "royal-cobalt", name: "Royal Cobalt", swatchHex: "#1F4AA6" },
          { id: "berry-wine", name: "Berry Wine", swatchHex: "#801F48" },
          { id: "sea-green", name: "Sea Green", swatchHex: "#1B7A66" },
        ],
      },
    ],
  },
];

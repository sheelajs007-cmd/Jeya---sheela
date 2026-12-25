import type { CategorySlug, SareeProduct } from "../types/saree";
import { BASE_IMAGES, makeColorVariant } from "./categories";

/**
 * Complete JS PEACOCK SAREE'S catalog.
 * STRICT RULE ENFORCED: Every single saree design has EXACTLY 3 distinct colour variations
 * rendered from the same underlying studio photograph so the weave, border, pallu, and model
 * remain 100% consistent while only the saree colour changes.
 */
export const SAREES: SareeProduct[] = [
  // 1. BANARASI SILK SAREE (Royal Red / Emerald Green / Royal Purple)
  {
    id: "banarasi-royal-brocade",
    slug: "banarasi-silk-saree",
    name: "Banarasi Silk Saree",
    sku: "JSP-BNR-101",
    category: "banarasi-sarees",
    secondaryCategories: ["silk-sarees", "wedding-collection", "traditional-sarees"],
    categoryLabel: "Banarasi Saree",
    price: 2499,
    originalPrice: 3299,
    basePhoto: "banarasi",
    baseImageSrc: BASE_IMAGES.banarasi,
    description:
      "Rich Banarasi silk saree adorned with all-over metallic gold zari floral jaal brocade and a statement paisley woven pallu. Designed for weddings, receptions, and cherished festive occasions.",
    fabric: "Pure Blend Banarasi Silk",
    weave: "All-over Gold Zari Floral Jaal",
    border: "Broad Woven Antique Gold Zari Border",
    blouse: "Matching Unstitched Brocade Blouse (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Wedding, Festive, Reception",
    care: "Dry Clean Only",
    isNewArrival: true,
    isBestSeller: true,
    colors: [
      makeColorVariant("banarasi", "royal-red", "Royal Red", "#9E1B32", {
        targetHue: 352,
        targetSat: 0.76,
        satScale: 1.06,
        lightScale: 1.04,
        satMix: 0.58,
      }),
      makeColorVariant("banarasi", "emerald-green", "Emerald Green", "#0B7A53", {
        isOriginal: true,
      }),
      makeColorVariant("banarasi", "royal-purple", "Royal Purple", "#5C2282", {
        targetHue: 278,
        targetSat: 0.68,
        satScale: 0.96,
        lightScale: 0.98,
        satMix: 0.58,
      }),
    ],
  },

  // 2. KANCHIPURAM SILK SAREE (Peacock Blue / Maroon / Mustard Yellow)
  {
    id: "kanchipuram-temple-zari",
    slug: "kanchipuram-silk-saree",
    name: "Kanchipuram Silk Saree",
    sku: "JSP-KNC-102",
    category: "kanchipuram-sarees",
    secondaryCategories: ["silk-sarees", "wedding-collection", "traditional-sarees"],
    categoryLabel: "Kanchipuram Saree",
    price: 3899,
    originalPrice: 4899,
    basePhoto: "kanchipuram",
    baseImageSrc: BASE_IMAGES.kanchipuram,
    description:
      "Classic South Indian Kanchipuram silk saree woven with delicate teardrop zari motifs, a wide traditional gold temple border, and a grand checked zari pallu finished with hand-knotted tassels.",
    fabric: "Kanchipuram Silk Blend",
    weave: "Handloom Zari Butti & Checked Pallu",
    border: "Wide Metallic Gold Temple Zari Border",
    blouse: "Matching Silk Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Muhurtham, Temple Festive, Wedding",
    care: "Dry Clean Only",
    isNewArrival: true,
    isBestSeller: true,
    colors: [
      makeColorVariant("kanchipuram", "peacock-blue", "Peacock Blue", "#006B8E", {
        isOriginal: true,
      }),
      makeColorVariant("kanchipuram", "maroon", "Maroon", "#6E1A2C", {
        targetHue: 348,
        targetSat: 0.66,
        satScale: 0.9,
        lightScale: 0.78,
        satMix: 0.56,
      }),
      makeColorVariant("kanchipuram", "mustard-yellow", "Mustard Yellow", "#C89520", {
        targetHue: 42,
        targetSat: 0.74,
        satScale: 0.94,
        lightScale: 1.4,
        satMix: 0.62,
      }),
    ],
  },

  // 3. SOFT SILK SAREE (Rose Pink / Teal Blue / Lavender)
  {
    id: "soft-silk-zari-butti",
    slug: "soft-silk-saree",
    name: "Soft Silk Saree",
    sku: "JSP-SFT-103",
    category: "soft-silk-sarees",
    secondaryCategories: ["silk-sarees", "party-wear-sarees", "traditional-sarees"],
    categoryLabel: "Soft Silk Saree",
    price: 2199,
    originalPrice: 2899,
    basePhoto: "softSilk",
    baseImageSrc: BASE_IMAGES.softSilk,
    description:
      "Graceful featherlight soft silk saree scattered with petite antique gold zari butti and framed by a sleek metallic border. Effortlessly comfortable to drape for long festive hours.",
    fabric: "Pure Feel Soft Silk",
    weave: "Fine Zari Butti with Rich Woven Pallu",
    border: "Sleek Metallic Antique Gold Border",
    blouse: "Matching Soft Silk Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Festive, Family Functions, Celebrations",
    care: "Dry Clean Recommended",
    isNewArrival: true,
    isBestSeller: true,
    colors: [
      makeColorVariant("softSilk", "rose-pink", "Rose Pink", "#C74B7B", {
        targetHue: 338,
        targetSat: 0.62,
        satScale: 0.88,
        lightScale: 1.32,
        satMix: 0.62,
      }),
      makeColorVariant("softSilk", "teal-blue", "Teal Blue", "#0E747E", {
        targetHue: 186,
        targetSat: 0.72,
        satScale: 0.98,
        lightScale: 0.95,
        satMix: 0.58,
      }),
      makeColorVariant("softSilk", "lavender", "Lavender", "#9470C9", {
        targetHue: 268,
        targetSat: 0.46,
        satScale: 0.7,
        lightScale: 1.5,
        satMix: 0.6,
      }),
    ],
  },

  // 4. COTTON SAREE (Yellow / Sky Blue / Bottle Green)
  {
    id: "handloom-cotton-selvedge",
    slug: "handloom-cotton-saree",
    name: "Handloom Cotton Saree",
    sku: "JSP-CTN-104",
    category: "cotton-sarees",
    secondaryCategories: ["daily-wear-sarees", "traditional-sarees"],
    categoryLabel: "Cotton Saree",
    price: 1299,
    originalPrice: 1699,
    basePhoto: "cotton",
    baseImageSrc: BASE_IMAGES.cotton,
    description:
      "Crisp, breathable handloom cotton saree crafted with a classic ivory-and-gold woven selvedge border and understated geometric pallu stripes for poised everyday comfort.",
    fabric: "100% Soft Handloom Cotton",
    weave: "Breathable Plain Weave with Striped Pallu",
    border: "Woven Ivory & Gold Selvedge Border",
    blouse: "Matching Cotton Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Office, Daily Wear, Daytime Gatherings",
    care: "Gentle Hand Wash Separately",
    isNewArrival: true,
    isBestSeller: true,
    colors: [
      makeColorVariant("cotton", "yellow", "Yellow", "#D4A31C", {
        targetHue: 45,
        targetSat: 0.74,
        satScale: 0.95,
        lightScale: 1.48,
        satMix: 0.65,
      }),
      makeColorVariant("cotton", "sky-blue", "Sky Blue", "#4C8FD6", {
        targetHue: 210,
        targetSat: 0.64,
        satScale: 0.82,
        lightScale: 1.38,
        satMix: 0.56,
      }),
      makeColorVariant("cotton", "bottle-green", "Bottle Green", "#16573E", {
        targetHue: 156,
        targetSat: 0.64,
        satScale: 0.86,
        lightScale: 0.84,
        satMix: 0.58,
      }),
    ],
  },

  // 5. ORGANZA SAREE (Peach / Lavender / Mint Green)
  {
    id: "organza-zari-glow",
    slug: "organza-zari-saree",
    name: "Luminous Organza Saree",
    sku: "JSP-ORG-105",
    category: "organza-sarees",
    secondaryCategories: ["designer-sarees", "party-wear-sarees"],
    categoryLabel: "Organza Saree",
    price: 2099,
    originalPrice: 2799,
    basePhoto: "softSilk",
    baseImageSrc: BASE_IMAGES.softSilk,
    description:
      "Airy, pastel-toned organza drape dotted with subtle antique gold zari butti and a delicate woven border. Brings refined contemporary charm to daytime weddings and festive brunches.",
    fabric: "Crisp Silk Organza",
    weave: "Light Translucent Body with Zari Pallu",
    border: "Minimal Woven Gold Zari Border",
    blouse: "Matching Silk-Blend Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Day Weddings, Engagements, Festive Brunches",
    care: "Dry Clean Only",
    isNewArrival: true,
    colors: [
      makeColorVariant("softSilk", "peach", "Peach", "#E39880", {
        targetHue: 18,
        targetSat: 0.6,
        satScale: 0.8,
        lightScale: 1.62,
        satMix: 0.7,
      }),
      makeColorVariant("softSilk", "lavender", "Lavender", "#9F7DD6", {
        targetHue: 268,
        targetSat: 0.45,
        satScale: 0.68,
        lightScale: 1.54,
        satMix: 0.62,
      }),
      makeColorVariant("softSilk", "mint-green", "Mint Green", "#6CBFA0", {
        targetHue: 158,
        targetSat: 0.44,
        satScale: 0.68,
        lightScale: 1.58,
        satMix: 0.65,
      }),
    ],
  },

  // 6. CHIFFON SAREE (Black / Pink / Wine)
  {
    id: "chiffon-scallop-drape",
    slug: "chiffon-scallop-saree",
    name: "Graceful Chiffon Saree",
    sku: "JSP-CHF-106",
    category: "chiffon-sarees",
    secondaryCategories: ["party-wear-sarees", "stone-work-sarees"],
    categoryLabel: "Chiffon Saree",
    price: 1899,
    originalPrice: 2499,
    basePhoto: "designer",
    baseImageSrc: BASE_IMAGES.designer,
    description:
      "Fluid, weightless chiffon saree sprinkled with fine sparkling stones and bordered by a finely worked scalloped trim. Moves effortlessly from cocktail evenings to festive dinners.",
    fabric: "Premium Pure-Feel Chiffon",
    weave: "Fluid Translucent Drape with Stone Spray",
    border: "Scalloped Beaded Embroidery Border",
    blouse: "Matching Embroidered Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Cocktail Evenings, Parties, Receptions",
    care: "Dry Clean Only",
    isNewArrival: true,
    colors: [
      makeColorVariant("designer", "black", "Black", "#202427", {
        targetHue: 205,
        targetSat: 0.08,
        satScale: 0.14,
        lightScale: 0.48,
        satMix: 0.85,
      }),
      makeColorVariant("designer", "pink", "Pink", "#CE5987", {
        targetHue: 336,
        targetSat: 0.62,
        satScale: 0.88,
        lightScale: 1.48,
        satMix: 0.66,
      }),
      makeColorVariant("designer", "wine", "Wine", "#6D1B3B", {
        targetHue: 338,
        targetSat: 0.62,
        satScale: 0.88,
        lightScale: 0.82,
        satMix: 0.6,
      }),
    ],
  },

  // 7. GEORGETTE SAREE (Beige / Navy Blue / Magenta)
  {
    id: "georgette-shimmer-weave",
    slug: "georgette-shimmer-saree",
    name: "Royal Georgette Saree",
    sku: "JSP-GRG-107",
    category: "georgette-sarees",
    secondaryCategories: ["designer-sarees", "party-wear-sarees"],
    categoryLabel: "Georgette Saree",
    price: 2299,
    originalPrice: 2999,
    basePhoto: "designer",
    baseImageSrc: BASE_IMAGES.designer,
    description:
      "Refined flowing georgette saree accented with delicate crystal highlights and a graceful scalloped lace border that frames every pleat beautifully.",
    fabric: "Soft Flowing Georgette",
    weave: "Fine Crepe Georgette with Crystal Work",
    border: "Intricate Scalloped Thread & Stone Border",
    blouse: "Matching Embellished Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Evening Celebrations, Sangeet, Receptions",
    care: "Dry Clean Only",
    colors: [
      makeColorVariant("designer", "beige", "Beige", "#C9B79C", {
        targetHue: 36,
        targetSat: 0.28,
        satScale: 0.36,
        lightScale: 1.72,
        satMix: 0.82,
      }),
      makeColorVariant("designer", "navy-blue", "Navy Blue", "#1A2E5C", {
        targetHue: 222,
        targetSat: 0.6,
        satScale: 0.84,
        lightScale: 0.72,
        satMix: 0.6,
      }),
      makeColorVariant("designer", "magenta", "Magenta", "#9F1A63", {
        targetHue: 326,
        targetSat: 0.74,
        satScale: 1.0,
        lightScale: 1.08,
        satMix: 0.62,
      }),
    ],
  },

  // 8. DESIGNER SAREE (Rose Gold / Emerald Green / Burgundy)
  {
    id: "designer-crystal-border",
    slug: "designer-crystal-saree",
    name: "Designer Crystal Border Saree",
    sku: "JSP-DSG-108",
    category: "designer-sarees",
    secondaryCategories: ["stone-work-sarees", "party-wear-sarees", "embroidery-sarees"],
    categoryLabel: "Designer Saree",
    price: 3499,
    originalPrice: 4499,
    basePhoto: "designer",
    baseImageSrc: BASE_IMAGES.designer,
    description:
      "Boutique signature designer saree showcasing delicate scattered silver-gold crystal stones across a fluid drape, framed by an intricately beaded scalloped border.",
    fabric: "Luxury Designer Georgette",
    weave: "Hand-Embellished Crystal Work & Cutwork",
    border: "Scalloped Silver-Gold Beaded Embroidery",
    blouse: "Matching Designer Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Receptions, Cocktail Nights, Festive Soirées",
    care: "Dry Clean Only",
    isNewArrival: true,
    isBestSeller: true,
    colors: [
      makeColorVariant("designer", "rose-gold", "Rose Gold", "#C69087", {
        targetHue: 12,
        targetSat: 0.36,
        satScale: 0.5,
        lightScale: 1.62,
        satMix: 0.75,
      }),
      makeColorVariant("designer", "emerald-green", "Emerald Green", "#0D7A72", {
        isOriginal: true,
      }),
      makeColorVariant("designer", "burgundy", "Burgundy", "#5C1628", {
        targetHue: 345,
        targetSat: 0.64,
        satScale: 0.88,
        lightScale: 0.74,
        satMix: 0.62,
      }),
    ],
  },

  // 9. WEDDING SAREE (Bridal Red / Royal Maroon / Golden Yellow)
  {
    id: "bridal-banarasi-heirloom",
    slug: "bridal-wedding-saree",
    name: "Bridal Heirloom Wedding Saree",
    sku: "JSP-WED-109",
    category: "wedding-collection",
    secondaryCategories: ["banarasi-sarees", "silk-sarees", "traditional-sarees"],
    categoryLabel: "Wedding Saree",
    price: 5499,
    originalPrice: 6999,
    basePhoto: "banarasi",
    baseImageSrc: BASE_IMAGES.banarasi,
    description:
      "Opulent bridal wedding saree drenched in rich floral zari brocade weaving with a heavy heirloom pallu. Crafted to shine beneath mandap lights and treasure for generations.",
    fabric: "Rich Bridal Silk Brocade",
    weave: "Dense Metallic Gold Zari Jaal",
    border: "Heirloom Broad Floral Zari Border",
    blouse: "Matching Heavy Brocade Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Bridal Muhurtham, Wedding Ceremony, Reception",
    care: "Dry Clean Only",
    isNewArrival: true,
    isBestSeller: true,
    colors: [
      makeColorVariant("banarasi", "bridal-red", "Bridal Red", "#A61529", {
        targetHue: 355,
        targetSat: 0.8,
        satScale: 1.1,
        lightScale: 1.0,
        satMix: 0.62,
      }),
      makeColorVariant("banarasi", "royal-maroon", "Royal Maroon", "#621527", {
        targetHue: 348,
        targetSat: 0.68,
        satScale: 0.92,
        lightScale: 0.76,
        satMix: 0.6,
      }),
      makeColorVariant("banarasi", "golden-yellow", "Golden Yellow", "#C8951F", {
        targetHue: 42,
        targetSat: 0.78,
        satScale: 0.96,
        lightScale: 1.38,
        satMix: 0.66,
      }),
    ],
  },

  // 10. STONE WORK SAREE (Silver Grey / Royal Blue / Rose Pink)
  {
    id: "stone-work-celestial",
    slug: "stone-work-saree",
    name: "Celestial Stone Work Saree",
    sku: "JSP-STN-110",
    category: "stone-work-sarees",
    secondaryCategories: ["designer-sarees", "party-wear-sarees"],
    categoryLabel: "Stone Work Saree",
    price: 2999,
    originalPrice: 3899,
    basePhoto: "designer",
    baseImageSrc: BASE_IMAGES.designer,
    description:
      "Luminous evening saree embellished with finely arranged shimmering stones and scalloped cutwork border that catches ambient light gracefully with every step.",
    fabric: "Premium Drape Georgette",
    weave: "Scattered Crystal Stone Setting",
    border: "Scalloped Metallic Stone-Work Trim",
    blouse: "Matching Stone-Work Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Receptions, Sangeet, Evening Parties",
    care: "Dry Clean Only",
    isNewArrival: true,
    isBestSeller: true,
    colors: [
      makeColorVariant("designer", "silver-grey", "Silver Grey", "#8D969D", {
        targetHue: 208,
        targetSat: 0.1,
        satScale: 0.16,
        lightScale: 1.54,
        satMix: 0.84,
      }),
      makeColorVariant("designer", "royal-blue", "Royal Blue", "#1D449B", {
        targetHue: 222,
        targetSat: 0.74,
        satScale: 1.02,
        lightScale: 1.04,
        satMix: 0.6,
      }),
      makeColorVariant("designer", "rose-pink", "Rose Pink", "#C76385", {
        targetHue: 340,
        targetSat: 0.5,
        satScale: 0.72,
        lightScale: 1.52,
        satMix: 0.66,
      }),
    ],
  },

  // 11. PARTY WEAR SAREE (Black / Wine / Champagne Gold)
  {
    id: "party-wear-evening-drape",
    slug: "party-wear-saree",
    name: "Evening Star Party Wear Saree",
    sku: "JSP-PTY-111",
    category: "party-wear-sarees",
    secondaryCategories: ["designer-sarees", "stone-work-sarees", "chiffon-sarees"],
    categoryLabel: "Party Wear Saree",
    price: 2799,
    originalPrice: 3599,
    basePhoto: "designer",
    baseImageSrc: BASE_IMAGES.designer,
    description:
      "Sleek modern party wear saree styled with fine crystal sparkle, soft sheer fluidity, and an opulent scalloped border built for evening celebrations.",
    fabric: "Shimmer Georgette Blend",
    weave: "Hand-Finished Stone & Beadwork",
    border: "Scalloped Crystal Embroidered Edge",
    blouse: "Matching Evening Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Cocktail Nights, Birthdays, Receptions",
    care: "Dry Clean Only",
    isBestSeller: true,
    colors: [
      makeColorVariant("designer", "black", "Black", "#1D2024", {
        targetHue: 210,
        targetSat: 0.08,
        satScale: 0.14,
        lightScale: 0.45,
        satMix: 0.86,
      }),
      makeColorVariant("designer", "wine", "Wine", "#6E1A39", {
        targetHue: 338,
        targetSat: 0.64,
        satScale: 0.9,
        lightScale: 0.82,
        satMix: 0.6,
      }),
      makeColorVariant("designer", "champagne-gold", "Champagne Gold", "#C2A15D", {
        targetHue: 40,
        targetSat: 0.46,
        satScale: 0.6,
        lightScale: 1.56,
        satMix: 0.72,
      }),
    ],
  },

  // 12. EMBROIDERY SAREE (Ivory / Peacock Green / Dusty Pink)
  {
    id: "embroidery-scallop-pearl",
    slug: "embroidery-scallop-saree",
    name: "Pearl Scallop Embroidery Saree",
    sku: "JSP-EMB-112",
    category: "embroidery-sarees",
    secondaryCategories: ["designer-sarees", "party-wear-sarees"],
    categoryLabel: "Embroidery Saree",
    price: 3199,
    originalPrice: 4099,
    basePhoto: "designer",
    baseImageSrc: BASE_IMAGES.designer,
    description:
      "Refined embroidery saree celebrating delicate scalloped needlework, subtle bead accents, and a gracefully cascading translucent pallu.",
    fabric: "Soft Georgette Silk",
    weave: "Scalloped Resham & Bead Embroidery",
    border: "Detailed Hand-Guided Embroidered Border",
    blouse: "Matching Embroidered Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Engagements, Festive Gatherings, Receptions",
    care: "Dry Clean Only",
    isNewArrival: true,
    colors: [
      makeColorVariant("designer", "ivory", "Ivory", "#E6DFCF", {
        targetHue: 40,
        targetSat: 0.22,
        satScale: 0.28,
        lightScale: 1.85,
        satMix: 0.86,
      }),
      makeColorVariant("designer", "peacock-green", "Peacock Green", "#0A6F6B", {
        isOriginal: true,
      }),
      makeColorVariant("designer", "dusty-pink", "Dusty Pink", "#B97D88", {
        targetHue: 348,
        targetSat: 0.36,
        satScale: 0.52,
        lightScale: 1.56,
        satMix: 0.72,
      }),
    ],
  },

  // 13. TRADITIONAL SILK SAREE (Kumkum Maroon / Temple Green / Turmeric Gold)
  {
    id: "traditional-korvai-kanchipuram",
    slug: "traditional-temple-silk-saree",
    name: "Traditional Temple Silk Saree",
    sku: "JSP-TRD-113",
    category: "traditional-sarees",
    secondaryCategories: ["silk-sarees", "kanchipuram-sarees", "wedding-collection"],
    categoryLabel: "Traditional Saree",
    price: 3599,
    originalPrice: 4499,
    basePhoto: "kanchipuram",
    baseImageSrc: BASE_IMAGES.kanchipuram,
    description:
      "Auspicious traditional silk saree designed with wide antique gold temple borders, rich zari checks along the pallu, and classic motif placement for rituals and festivals.",
    fabric: "Traditional Handloom Silk",
    weave: "Classic Temple Border & Zari Checked Pallu",
    border: "Broad Metallic Gold Temple Border",
    blouse: "Matching Silk Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Poojas, Temple Visits, Traditional Weddings",
    care: "Dry Clean Only",
    isBestSeller: true,
    colors: [
      makeColorVariant("kanchipuram", "kumkum-maroon", "Kumkum Maroon", "#7A1C2B", {
        targetHue: 350,
        targetSat: 0.68,
        satScale: 0.94,
        lightScale: 0.82,
        satMix: 0.58,
      }),
      makeColorVariant("kanchipuram", "temple-green", "Temple Green", "#0E6B4B", {
        targetHue: 158,
        targetSat: 0.72,
        satScale: 0.96,
        lightScale: 0.94,
        satMix: 0.58,
      }),
      makeColorVariant("kanchipuram", "turmeric-gold", "Turmeric Gold", "#C69118", {
        targetHue: 42,
        targetSat: 0.78,
        satScale: 0.98,
        lightScale: 1.38,
        satMix: 0.66,
      }),
    ],
  },

  // 14. DAILY WEAR COTTON SAREE (Coral Peach / Indigo Blue / Sage Green)
  {
    id: "daily-wear-breathable-cotton",
    slug: "daily-wear-cotton-saree",
    name: "Everyday Breathable Cotton Saree",
    sku: "JSP-DLY-114",
    category: "daily-wear-sarees",
    secondaryCategories: ["cotton-sarees"],
    categoryLabel: "Daily Wear Saree",
    price: 1099,
    originalPrice: 1499,
    basePhoto: "cotton",
    baseImageSrc: BASE_IMAGES.cotton,
    description:
      "Lightweight everyday cotton drape with crisp white-and-gold borders and airy geometric pallu lines. Crafted to stay cool, neat, and dignified throughout the day.",
    fabric: "Soft Combed Cotton",
    weave: "Airy Everyday Handloom Weave",
    border: "Minimal Woven Ivory & Gold Edge",
    blouse: "Matching Cotton Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Daily Wear, Workwear, Casual Outings",
    care: "Gentle Cold Machine or Hand Wash",
    isBestSeller: true,
    colors: [
      makeColorVariant("cotton", "coral-peach", "Coral Peach", "#D97C63", {
        targetHue: 14,
        targetSat: 0.64,
        satScale: 0.82,
        lightScale: 1.48,
        satMix: 0.64,
      }),
      makeColorVariant("cotton", "indigo-blue", "Indigo Blue", "#1E4B9E", {
        isOriginal: true,
      }),
      makeColorVariant("cotton", "sage-green", "Sage Green", "#638D73", {
        targetHue: 144,
        targetSat: 0.28,
        satScale: 0.44,
        lightScale: 1.24,
        satMix: 0.68,
      }),
    ],
  },

  // 15. PURE SILK SAREE (Royal Crimson / Peacock Teal / Deep Violet)
  {
    id: "pure-silk-royal-butti",
    slug: "pure-silk-saree",
    name: "Pure Heritage Silk Saree",
    sku: "JSP-SLK-115",
    category: "silk-sarees",
    secondaryCategories: ["kanchipuram-sarees", "traditional-sarees", "wedding-collection"],
    categoryLabel: "Silk Saree",
    price: 4299,
    originalPrice: 5299,
    basePhoto: "kanchipuram",
    baseImageSrc: BASE_IMAGES.kanchipuram,
    description:
      "Lustrous pure-feel silk saree carrying timeless gold teardrop motifs, a rich checked pallu, and a ceremonial gold border designed to make every occasion memorable.",
    fabric: "Pure Mulberry-Finish Silk",
    weave: "Zari Butti Body with Tasselled Pallu",
    border: "Ceremonial Wide Gold Zari Border",
    blouse: "Matching Silk Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Weddings, Anniversaries, Grand Festivals",
    care: "Dry Clean Only",
    isNewArrival: true,
    colors: [
      makeColorVariant("kanchipuram", "royal-crimson", "Royal Crimson", "#9A1834", {
        targetHue: 348,
        targetSat: 0.78,
        satScale: 1.05,
        lightScale: 1.0,
        satMix: 0.6,
      }),
      makeColorVariant("kanchipuram", "peacock-teal", "Peacock Teal", "#006B8E", {
        isOriginal: true,
      }),
      makeColorVariant("kanchipuram", "deep-violet", "Deep Violet", "#4E2278", {
        targetHue: 274,
        targetSat: 0.62,
        satScale: 0.88,
        lightScale: 0.88,
        satMix: 0.6,
      }),
    ],
  },

  // 16. BANARASI BRIDAL JAAL (Sindoor Red / Forest Emerald / Deep Plum)
  {
    id: "banarasi-bridal-jaal",
    slug: "banarasi-bridal-jaal-saree",
    name: "Banarasi Zari Jaal Bridal Saree",
    sku: "JSP-BNR-116",
    category: "banarasi-sarees",
    secondaryCategories: ["wedding-collection", "silk-sarees"],
    categoryLabel: "Banarasi Saree",
    price: 4699,
    originalPrice: 5999,
    basePhoto: "banarasi",
    baseImageSrc: BASE_IMAGES.banarasi,
    description:
      "Ceremonial Banarasi saree woven edge-to-edge with gleaming gold floral vines and a heavily detailed paisley pallu, crafted for grand celebrations.",
    fabric: "Rich Katan-Finish Banarasi Silk",
    weave: "Heavy Gold Floral Brocade Jaal",
    border: "Ornate Double-Framed Zari Border",
    blouse: "Matching Brocade Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Bridal Wear, Festive Receptions, Engagements",
    care: "Dry Clean Only",
    colors: [
      makeColorVariant("banarasi", "sindoor-red", "Sindoor Red", "#B01A24", {
        targetHue: 356,
        targetSat: 0.82,
        satScale: 1.12,
        lightScale: 1.06,
        satMix: 0.62,
      }),
      makeColorVariant("banarasi", "forest-emerald", "Forest Emerald", "#0B7A53", {
        isOriginal: true,
      }),
      makeColorVariant("banarasi", "deep-plum", "Deep Plum", "#5D1E4D", {
        targetHue: 316,
        targetSat: 0.62,
        satScale: 0.88,
        lightScale: 0.84,
        satMix: 0.6,
      }),
    ],
  },

  // 17. SOFT SILK PEARL BUTTI (Blush Rose / Royal Violet / Turquoise Blue)
  {
    id: "soft-silk-pearl-butti",
    slug: "soft-silk-pearl-butti-saree",
    name: "Soft Silk Classic Butti Saree",
    sku: "JSP-SFT-117",
    category: "soft-silk-sarees",
    secondaryCategories: ["silk-sarees", "traditional-sarees"],
    categoryLabel: "Soft Silk Saree",
    price: 2599,
    originalPrice: 3299,
    basePhoto: "softSilk",
    baseImageSrc: BASE_IMAGES.softSilk,
    description:
      "Fluid soft silk saree accented with refined antique gold butti motifs and a finely shimmering pallu. Balanced elegance for effortless draping.",
    fabric: "Featherlight Soft Silk",
    weave: "Woven Zari Butti & Matte Gold Pallu",
    border: "Refined Slim Antique Gold Border",
    blouse: "Matching Soft Silk Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Festivals, Baby Showers, Family Events",
    care: "Dry Clean Only",
    colors: [
      makeColorVariant("softSilk", "blush-rose", "Blush Rose", "#D1688B", {
        targetHue: 342,
        targetSat: 0.54,
        satScale: 0.78,
        lightScale: 1.48,
        satMix: 0.65,
      }),
      makeColorVariant("softSilk", "royal-violet", "Royal Violet", "#6B2D9E", {
        isOriginal: true,
      }),
      makeColorVariant("softSilk", "turquoise-blue", "Turquoise Blue", "#148794", {
        targetHue: 188,
        targetSat: 0.72,
        satScale: 0.98,
        lightScale: 1.08,
        satMix: 0.58,
      }),
    ],
  },

  // 18. FESTIVE HANDLOOM COTTON (Mustard Gold / Lotus Pink / Royal Blue)
  {
    id: "cotton-festive-zari",
    slug: "festive-handloom-cotton-saree",
    name: "Festive Zari Border Cotton Saree",
    sku: "JSP-CTN-118",
    category: "cotton-sarees",
    secondaryCategories: ["traditional-sarees", "daily-wear-sarees"],
    categoryLabel: "Cotton Saree",
    price: 1599,
    originalPrice: 2099,
    basePhoto: "cotton",
    baseImageSrc: BASE_IMAGES.cotton,
    description:
      "Refined handloom cotton saree elevated with an ivory-gold woven selvedge border and artisan geometric pallu work suited for daytime celebrations.",
    fabric: "Mercerised Handloom Cotton",
    weave: "Fine Weave with Geometric Zari Pallu",
    border: "Ivory & Metallic Gold Border",
    blouse: "Matching Cotton Blouse Piece (0.8m)",
    length: "5.5 m Saree + 0.8 m Blouse Piece",
    occasion: "Daytime Festivals, Cultural Events, Office",
    care: "Gentle Hand Wash",
    colors: [
      makeColorVariant("cotton", "mustard-gold", "Mustard Gold", "#CA9822", {
        targetHue: 42,
        targetSat: 0.74,
        satScale: 0.94,
        lightScale: 1.44,
        satMix: 0.64,
      }),
      makeColorVariant("cotton", "lotus-pink", "Lotus Pink", "#C75A80", {
        targetHue: 340,
        targetSat: 0.54,
        satScale: 0.78,
        lightScale: 1.38,
        satMix: 0.62,
      }),
      makeColorVariant("cotton", "deep-teal", "Deep Teal", "#0C6B6E", {
        targetHue: 182,
        targetSat: 0.72,
        satScale: 0.94,
        lightScale: 0.96,
        satMix: 0.58,
      }),
    ],
  },
];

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

import type { SampleReview } from "../types/saree";

/**
 * Sample review previews shown as layout placeholders until verified customer
 * feedback is collected and published by JS PEACOCK SAREE'S.
 */
export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: "sample-1",
    name: "Ananya Krishnan",
    city: "Chennai",
    rating: 5,
    sareeType: "Kanchipuram Silk Saree",
    comment:
      "The peacock blue shade and broad gold temple border looked graceful under natural lighting. Having three colour choices in the same weave made comparing easy.",
    isSample: true,
  },
  {
    id: "sample-2",
    name: "Divya Nair",
    city: "Bengaluru",
    rating: 5,
    sareeType: "Banarasi Silk Saree",
    comment:
      "Ordered the Emerald Green Banarasi saree via WhatsApp. The pre-filled message listed my exact colour selection clearly, and the drape feels rich yet manageable.",
    isSample: true,
  },
  {
    id: "sample-3",
    name: "Meera Subramanian",
    city: "Coimbatore",
    rating: 5,
    sareeType: "Soft Silk Saree",
    comment:
      "Soft, lightweight silk with neat gold butti motifs. Ideal for a full day of family celebrations without feeling heavy on the shoulder.",
    isSample: true,
  },
  {
    id: "sample-4",
    name: "Priya Venkatesh",
    city: "Hyderabad",
    rating: 5,
    sareeType: "Designer Crystal Border Saree",
    comment:
      "Subtle sparkle along the scalloped border adds just the right elegance for an evening reception. Rose Gold and Burgundy both looked stunning in the previews.",
    isSample: true,
  },
];

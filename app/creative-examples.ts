export const creativeExamples = [
  {
    id: "adidas", name: "Adidas",
    original: { src: "/assets/examples/adidas-original-large.webp", width: 774, height: 1104, alt: "Original Adidas running ad with widely spaced lettering over a runner" },
    recreated: { src: "/assets/examples/adidas-recreated-large.webp", width: 1024, height: 1536, alt: "Recreated Adidas running ad with a left-aligned headline beside the runner" },
    summary: "The headline moves into one clear block, with the runner beside it instead of behind it.",
  },
  {
    id: "fanta", name: "Fanta",
    original: { src: "/assets/examples/fanta-original.webp", width: 736, height: 1041, alt: "Original Fanta ad showing an orange with a can lid, a curved headline and a small logo" },
    recreated: { src: "/assets/examples/fanta-recreated.webp", width: 1054, height: 1492, alt: "Recreated Fanta ad with a level headline, central orange and a larger brand mark" },
    summary: "The idea stays the same: an orange that opens like a can. The headline is straight now, and the logo is larger.",
  },
  {
    id: "adobe", name: "Adobe",
    original: { src: "/assets/examples/adobe-original.webp", width: 174, height: 174, alt: "Original Adobe Acrobat ad with the headline Merge your files into one polished PDF above document previews" },
    recreated: { src: "/assets/examples/adobe-recreated.webp", width: 1254, height: 1254, alt: "Recreated Adobe Acrobat ad with a larger headline and a visual showing documents combining into one PDF" },
    summary: "Separate files lead into one PDF, right under the headline. The picture now shows the benefit.",
  },
  {
    id: "mcdonalds", name: "McDonald’s",
    original: { src: "/assets/examples/mcdonalds-original.webp", width: 736, height: 920, alt: "Original McDonald’s ad with chairs and a table made from fries, and a small message near the bottom" },
    recreated: { src: "/assets/examples/mcdonalds-recreated.webp", width: 1086, height: 1448, alt: "Recreated McDonald’s ad with the meal message above the fries furniture and a larger closing line" },
    summary: "The furniture made of fries stays. The message moves above it and gets more room.",
  },
] as const;

export type CreativeExampleId = (typeof creativeExamples)[number]["id"];
export type CreativeAsset = { src: string; width: number; height: number; alt: string };

// The Adidas pictures, by name: the ad, its redesign, and NeuroVision's attention
// heatmap of the original without area labels.
export const adidasLarge: CreativeAsset = creativeExamples[0].original;
export const adidasRecreatedLarge: CreativeAsset = creativeExamples[0].recreated;
export const adidasAttentionLarge: CreativeAsset = { src: "/assets/examples/adidas-original-attention-large.webp", width: 774, height: 1104, alt: "NeuroVision attention heatmap over the original Adidas ad: attention gathers on the runner's head and upper body" };

// Attention heatmaps produced by NeuroVision, already printed over the design.
// Only examples listed here show a heatmap anywhere on the site.
export const creativeHeatmaps: Partial<Record<CreativeExampleId, { original: CreativeAsset; recreated: CreativeAsset }>> = {
  adidas: {
    original: { src: "/assets/examples/adidas-original-heatmap.webp", width: 516, height: 735, alt: "NeuroVision attention heatmap over the original Adidas ad, with the share of attention on each area" },
    recreated: { src: "/assets/examples/adidas-recreated-heatmap.webp", width: 516, height: 735, alt: "NeuroVision attention heatmap over the recreated Adidas ad, with the share of attention on each area" },
  },
};

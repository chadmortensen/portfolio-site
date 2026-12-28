// Real work from each case study, cropped to fill a card (replaced the AI desk scenes, Dec 2026).
// Shared by the home carousel cards and the Work menu cards, keyed by case study route.
// objectPosition picks which part of a wide image shows in the tall desktop slot;
// zoom (1 = none) scales the image from that same point.
export type CaseStudyThumb = { src: string; objectPosition: string; zoom?: number };

export const CASE_STUDY_THUMBS: Record<string, CaseStudyThumb> = {
  "/work/brightside-product-vision": { src: "/img/bright-challenge.jpg", objectPosition: "60% 50%" },
  "/work/etsy-fulfillment-strategy": { src: "/img/case-etsy-miro.jpg", objectPosition: "58% 50%" },
  "/work/walmart-baby-registry": { src: "/img/case-walmart-hmw.jpg", objectPosition: "0% 100%", zoom: 1.35 },
  "/work/ai-native-design-team-abridged": { src: "/img/case-ai-native.jpg", objectPosition: "50% 50%" },
  "/work/leading-teams-and-agents": { src: "/img/case-leading-agents.png", objectPosition: "50% 3%" },
};

/** Inline style for a thumb's crop and zoom, or undefined when the image fills the card as is. */
export const thumbStyle = (thumb?: CaseStudyThumb) =>
  thumb
    ? { objectPosition: thumb.objectPosition, transform: thumb.zoom ? `scale(${thumb.zoom})` : undefined, transformOrigin: thumb.objectPosition }
    : undefined;

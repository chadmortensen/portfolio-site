/**
 * One title and description per public page. Used twice:
 *  - at build time (pageMetaHtml in vite.config.ts) to write a static HTML file per route,
 *    so crawlers and link previews see the right title without running JavaScript;
 *  - in the browser (usePageMeta) to keep the tab title and head tags right during client-side navigation.
 * Keep titles under about 60 characters and descriptions under about 160.
 */
export const SITE_URL = "https://uxtips.com";

export type PageMeta = { title: string; description: string };

export const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "Chad Mortensen - Empathetic Design Leader | 13+ Years Leading Teams",
    description:
      "Chad Mortensen is a product design leader with 13+ years of leadership experience at Brightside Health, Etsy, and Walmart. He builds and leads design teams that ship products and turn complex problems into meaningful outcomes.",
  },
  "/work/walmart-baby-registry": {
    title: "Walmart Baby Registry Case Study | Chad Mortensen",
    description:
      "How Chad Mortensen led a rapid turnaround of Walmart's baby registry in one quarter, increasing quality registry creations by 28%.",
  },
  "/work/etsy-fulfillment-strategy": {
    title: "Etsy Fulfillment Design Strategy | Chad Mortensen",
    description:
      "How Chad Mortensen aligned Etsy's senior fulfillment leadership around a shared design strategy for buyers and sellers.",
  },
  "/work/brightside-product-vision": {
    title: "Brightside Health Product Vision | Chad Mortensen",
    description:
      "Product vision and alignment at Brightside Health, and coaching a senior designer to become a strategic partner.",
  },
  "/work/how-i-lead": {
    title: "How I Lead: Design Leadership | Chad Mortensen",
    description:
      "How Chad Mortensen leads design teams: staying close to the work, growing people, and scaling design practice.",
  },
  "/work/chad-mapped-ai-design-process": {
    title: "Chad, mapped: An AI-Native Design Process | Chad Mortensen",
    description:
      "An AI-native design process for telling a career beyond the résumé: research, synthesis and an interactive career map.",
  },
  "/work/ai-native-design-team": {
    title: "Designers to Builders: An AI-Native Design Team Plan | Chad Mortensen",
    description:
      "A gated 12 to 18 month plan to help a 30-person design team become AI-native and ship UI as code.",
  },
  "/work/ai-native-design-team-abridged": {
    title: "Designers to Builders (Abridged): An AI-Native Design Team Plan | Chad Mortensen",
    description:
      "The short version of a gated 12 to 18 month plan to help a 30-person design team become AI-native.",
  },
  "/work/leading-teams-and-ai": {
    title: "What Leading Teams Taught Me About Working with AI | Chad Mortensen",
    description:
      "A plain-language guide to working with AI for people who lead teams, from a first assistant to a few agents. Built on five principles Chad Mortensen uses with design teams.",
  },
  "/chad-mapped": {
    title: "Chad, mapped: Interactive Career Map | Chad Mortensen",
    description:
      "An interactive map of the stories behind 13+ years of leading design teams, by role, theme and in 3D.",
  },
  "/ds": {
    title: "Design System | Chad Mortensen",
    description: "The tokens and components behind Chad Mortensen's portfolio site.",
  },
};

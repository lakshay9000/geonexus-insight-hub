import semiconductor from "@/assets/dev-semiconductor.jpg";
import trade from "@/assets/dev-trade.jpg";
import minerals from "@/assets/dev-minerals.jpg";
import defence from "@/assets/dev-defence.jpg";
import energy from "@/assets/dev-energy.jpg";
import ai from "@/assets/dev-ai.jpg";

export const developments = [
  {
    image: semiconductor,
    category: "Semiconductors",
    title: "The Chip War Enters a New Phase",
    summary:
      "Export controls, foundry expansion and the scramble for advanced lithography are redrawing the map of global tech power.",
  },
  {
    image: defence,
    category: "Indo-Pacific",
    title: "Carrier Deployments Reshape the Pacific",
    summary:
      "Rising naval activity across the South China Sea signals a new era of maritime posturing between great powers.",
  },
  {
    image: minerals,
    category: "Critical Minerals",
    title: "The Rare Earths Squeeze",
    summary:
      "As demand for EVs and defence platforms soars, control over lithium, cobalt and rare earths is now strategic currency.",
  },
  {
    image: energy,
    category: "Energy Security",
    title: "Pipelines, LNG and the New Energy Map",
    summary:
      "Sanctions and shifting flows are reshaping how nations secure the barrels and molecules that power their economies.",
  },
  {
    image: trade,
    category: "Global Trade",
    title: "Chokepoints of the Global Economy",
    summary:
      "From the Red Sea to the Strait of Malacca, maritime bottlenecks are testing the resilience of global supply chains.",
  },
  {
    image: ai,
    category: "Artificial Intelligence",
    title: "AI, Compute and Sovereign Stacks",
    summary:
      "Nations race to secure GPUs, data and models — the compute layer is fast becoming the new strategic frontier.",
  },
] as const;

export const topics = [
  "India",
  "China",
  "United States",
  "Russia",
  "Europe",
  "Middle East",
  "Indo-Pacific",
  "Critical Minerals",
  "Rare Earths",
  "Energy Security",
  "Global Trade",
  "Artificial Intelligence",
  "Maritime Security",
  "Supply Chains",
] as const;

export const shorts = [
  { title: "Why the Strait of Hormuz Still Matters", duration: "0:58", tag: "Energy" },
  { title: "India's Semiconductor Bet, Explained", tag: "Semiconductors", duration: "1:12" },
  { title: "The Rare Earths Chokepoint", duration: "0:47", tag: "Critical Minerals" },
  { title: "Taiwan, TSMC and the Global Chip Race", duration: "1:04", tag: "Indo-Pacific" },
  { title: "How Sanctions Reshape Oil Flows", duration: "0:53", tag: "Global Trade" },
  { title: "AI Compute — The New Strategic Weapon", duration: "1:20", tag: "AI" },
] as const;

export const YOUTUBE_URL = "https://www.youtube.com/@GeoNexus360";
export const INSTAGRAM_URL = "https://www.instagram.com/geonexus360";
export const EMAIL = "contact@geonexus360.com";

export const breakingNews = [
  { category: "Nuclear", title: "India secures uranium agreement" },
  { category: "Critical Minerals", title: "China expands rare earth export controls" },
  { category: "Energy", title: "OPEC+ extends production cuts" },
  { category: "Defence", title: "NATO summit concludes" },
  { category: "Semiconductors", title: "US announces new semiconductor restrictions" },
  { category: "Indo-Pacific", title: "Quad reaffirms maritime cooperation" },
  { category: "Trade", title: "Red Sea shipping volumes remain below 2023 levels" },
] as const;
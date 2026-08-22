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

export const YOUTUBE_URL = "https://youtube.com/@geonexus360";
export const INSTAGRAM_URL = "https://www.instagram.com/geonexus360";
export const EMAIL = "connectgeonexus@gmail.com";

export const breakingNews = [
  { category: "Nuclear", title: "India secures uranium agreement" },
  { category: "Critical Minerals", title: "China expands rare earth export controls" },
  { category: "Energy", title: "OPEC+ extends production cuts" },
  { category: "Defence", title: "NATO summit concludes" },
  { category: "Semiconductors", title: "US announces new semiconductor restrictions" },
  { category: "Indo-Pacific", title: "Quad reaffirms maritime cooperation" },
  { category: "Trade", title: "Red Sea shipping volumes remain below 2023 levels" },
] as const;
/* ---------- EDITORIAL PILLARS ---------- */

export const historyExplainers = [
  { category: "Partition & Independence", title: "How 1947 Still Shapes South Asian Strategy", summary: "Borders drawn in months continue to define Kashmir, water treaties and nuclear deterrence on the subcontinent." },
  { category: "Cold War", title: "Non-Alignment and the Origins of Strategic Autonomy", summary: "Why India refused both blocs — and how that instinct survives in today's multipolar balancing act." },
  { category: "Wars & Battles", title: "The Battles That Redrew the Modern Middle East", summary: "From Sykes-Picot to 1948, 1967 and 1973 — the campaigns behind today's fault lines." },
  { category: "Empire & Trade", title: "Sea Power, Spice and the First Global Economy", summary: "How maritime empires built the chokepoints that still govern world trade." },
  { category: "Turning Points", title: "1971, 1991, 2008: Three Shocks That Reset World Order", summary: "War, the Soviet collapse and the financial crisis — and the strategic reordering each triggered." },
  { category: "Archives", title: "Timelines: A Century of Great-Power Competition", summary: "A visual chronology of alliances, arms races and the treaties that held — or failed." },
] as const;

export const geopoliticsConcepts = [
  { category: "Strategy", title: "Chokepoints: Why Geography Still Decides Power", summary: "Hormuz, Malacca, Suez, Bab el-Mandeb — how narrow waters translate into leverage." },
  { category: "Deterrence", title: "Nuclear Deterrence, Explained Simply", summary: "Second-strike capability, no-first-use and the logic that keeps great powers cautious." },
  { category: "Economic Statecraft", title: "Sanctions, Tariffs and Weaponised Interdependence", summary: "How trade, finance and technology became instruments of coercion." },
  { category: "Critical Minerals", title: "The Minerals Behind the Energy Transition", summary: "Lithium, cobalt, nickel and rare earths — concentration, processing and dependency." },
  { category: "Technology", title: "Semiconductors as Strategic Infrastructure", summary: "Why a handful of fabs and one lithography firm sit at the centre of global competition." },
  { category: "Alliances", title: "Balancing, Bandwagoning and Hedging", summary: "The three moves states make when power shifts — with real-world examples." },
] as const;

export const politicsIdeas = [
  { category: "IR Theory", title: "Realism vs Liberalism vs Constructivism", summary: "Three lenses on why states behave the way they do — applied to current crises." },
  { category: "Ideologies", title: "Nationalism, Populism and Sovereignty", summary: "How political ideas travel across borders and reshape foreign policy." },
  { category: "Concepts", title: "What Sovereignty Actually Means Today", summary: "Legal, economic and digital sovereignty — and where they collide." },
  { category: "Order", title: "Hegemony, Multipolarity and the Rules-Based Order", summary: "Who writes the rules, who enforces them, and what happens when they weaken." },
  { category: "Political Economy", title: "Industrial Policy Is Back — Why?", summary: "From Washington to Delhi to Brussels, the state is intervening again." },
  { category: "Institutions", title: "Do the UN, WTO and IMF Still Matter?", summary: "The institutional architecture of global governance, under strain." },
] as const;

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

export const YOUTUBE_URL = "https://youtube.com/@geonexus360";
export const INSTAGRAM_URL = "https://www.instagram.com/geonexus360";
export const EMAIL = "connectgeonexus@gmail.com";

// No live headline feed is connected yet, so the ticker remains hidden rather than implying invented news.
export const breakingNews: readonly { category: string; title: string }[] = [];
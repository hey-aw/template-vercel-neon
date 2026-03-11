export type WordCategory = "animal" | "object";

export type DictionaryWord = {
  word: string;
  category: WordCategory;
  emoji: string;
  altText: string;
};

export const animalWords: DictionaryWord[] = [
  { word: "otter", category: "animal", emoji: "🦦", altText: "otter" },
  { word: "fox", category: "animal", emoji: "🦊", altText: "fox" },
  { word: "tiger", category: "animal", emoji: "🐯", altText: "tiger" },
  { word: "rabbit", category: "animal", emoji: "🐰", altText: "rabbit" },
  { word: "panda", category: "animal", emoji: "🐼", altText: "panda" },
  { word: "eagle", category: "animal", emoji: "🦅", altText: "eagle" },
  { word: "turtle", category: "animal", emoji: "🐢", altText: "turtle" },
  { word: "dolphin", category: "animal", emoji: "🐬", altText: "dolphin" },
];

export const objectWords: DictionaryWord[] = [
  { word: "pencil", category: "object", emoji: "✏️", altText: "pencil" },
  { word: "lantern", category: "object", emoji: "🏮", altText: "lantern" },
  { word: "kite", category: "object", emoji: "🪁", altText: "kite" },
  { word: "drum", category: "object", emoji: "🥁", altText: "drum" },
  { word: "rocket", category: "object", emoji: "🚀", altText: "rocket" },
  { word: "helmet", category: "object", emoji: "⛑️", altText: "helmet" },
  { word: "magnet", category: "object", emoji: "🧲", altText: "magnet" },
  { word: "backpack", category: "object", emoji: "🎒", altText: "backpack" },
];

export const wordsByCategory: Record<WordCategory, DictionaryWord[]> = {
  animal: animalWords,
  object: objectWords,
};

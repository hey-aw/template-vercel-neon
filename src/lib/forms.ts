export const WORD_IMAGES = {
  animal: {
    otter: "/images/animals/otter.svg",
    fox: "/images/animals/fox.svg",
  },
  object: {
    lantern: "/images/objects/lantern.svg",
    pencil: "/images/objects/pencil.svg",
  },
} as const;

export const FORM_ROUTES: Record<string, string> = {
  "otter:lantern": "https://forms.gle/DV7tJQsyW5yukf2r8",
  "fox:pencil": "https://forms.gle/zgstq1t2ki2YZYiN6",
};

export function normalizeWord(value: string) {
  return value.trim().toLowerCase();
}

export function getPreview(category: "animal" | "object", word: string) {
  const normalized = normalizeWord(word);
  return WORD_IMAGES[category][
    normalized as keyof (typeof WORD_IMAGES)[typeof category]
  ] ?? null;
}

export function getRoute(animal: string, object: string) {
  const key = `${normalizeWord(animal)}:${normalizeWord(object)}`;
  return FORM_ROUTES[key] ?? null;
}

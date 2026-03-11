import { animalWords, objectWords, wordsByCategory, type DictionaryWord, type WordCategory } from "@/lib/forms/words";

export type RedirectCode = {
  id: string;
  animalWord: string;
  objectWord: string;
  codeKey: string;
  targetUrl: string;
  normalizedTargetUrl: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  clickCount: number;
};

type StoreState = {
  redirects: Map<string, RedirectCode>;
};

const DEFAULT_TARGET = "https://docs.google.com/forms/d/e/1FAIpQLSfD8u_MOCK_CLASSROOM_FORM/viewform";

const globalStore = globalThis as typeof globalThis & { __formsStore?: StoreState };

function createInitialState(): StoreState {
  const redirects = new Map<string, RedirectCode>();
  const seed = makeRecord("otter", "lantern", DEFAULT_TARGET);
  redirects.set(seed.codeKey, seed);
  return { redirects };
}

function getStore() {
  if (!globalStore.__formsStore) {
    globalStore.__formsStore = createInitialState();
  }

  return globalStore.__formsStore;
}

function makeRecord(animalWord: string, objectWord: string, targetUrl: string): RedirectCode {
  const normalizedTargetUrl = normalizeTargetUrl(targetUrl);

  return {
    id: crypto.randomUUID(),
    animalWord,
    objectWord,
    codeKey: makeCodeKey(animalWord, objectWord),
    targetUrl,
    normalizedTargetUrl,
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
    clickCount: 0,
  };
}

export function normalizeInput(value: string) {
  return value.toLowerCase().trim().replace(/-/g, " ").replace(/\s+/g, " ");
}

export function normalizeTargetUrl(value: string) {
  return value.trim();
}

export function makeCodeKey(animal: string, object: string) {
  return `${normalizeInput(animal)}:${normalizeInput(object)}`;
}

export function isAllowedGoogleFormUrl(urlValue: string) {
  try {
    const parsed = new URL(normalizeTargetUrl(urlValue));
    const hostname = parsed.hostname.toLowerCase();

    if (hostname === "forms.gle") {
      return true;
    }

    return hostname === "docs.google.com" && parsed.pathname.startsWith("/forms/");
  } catch {
    return false;
  }
}

export function findWord(category: WordCategory, value: string): DictionaryWord | null {
  const normalized = normalizeInput(value);
  return wordsByCategory[category].find((entry) => entry.word === normalized) ?? null;
}

export function suggestWord(category: WordCategory, value: string) {
  const normalized = normalizeInput(value);

  if (!normalized) {
    return null;
  }

  return wordsByCategory[category].find((entry) => entry.word.startsWith(normalized)) ?? null;
}

export function createRedirectCode(targetUrl: string) {
  if (!isAllowedGoogleFormUrl(targetUrl)) {
    throw new Error("Please use a Google Forms URL from forms.gle or docs.google.com/forms.");
  }

  const store = getStore();
  const maxAttempts = 200;

  for (let index = 0; index < maxAttempts; index += 1) {
    const animal = animalWords[Math.floor(Math.random() * animalWords.length)];
    const object = objectWords[Math.floor(Math.random() * objectWords.length)];
    const key = makeCodeKey(animal.word, object.word);

    if (store.redirects.has(key)) {
      continue;
    }

    const record = makeRecord(animal.word, object.word, targetUrl);
    store.redirects.set(key, record);

    return record;
  }

  throw new Error("No available code pairs. Expand the word dictionary.");
}

export function resolveRedirect(animal: string, object: string) {
  const key = makeCodeKey(animal, object);
  const store = getStore();
  const record = store.redirects.get(key);

  if (!record || !record.isActive) {
    return null;
  }

  return record;
}

export function incrementClickCount(key: string) {
  const store = getStore();
  const record = store.redirects.get(key);

  if (record) {
    record.clickCount += 1;
    record.updatedAt = new Date();
  }
}

"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { getPreview, getRoute, normalizeWord } from "@/lib/forms";

export default function HomePage() {
  const [animal, setAnimal] = useState("");
  const [object, setObject] = useState("");
  const [error, setError] = useState("");

  const animalPreview = useMemo(() => getPreview("animal", animal), [animal]);
  const objectPreview = useMemo(() => getPreview("object", object), [object]);

  const animalValid = !!animalPreview;
  const objectValid = !!objectPreview;
  const canSubmit = animalValid && objectValid;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const target = getRoute(animal, object);
    if (!target) {
      setError("That class code wasn’t found. Check the words and pictures.");
      return;
    }

    window.location.href = target;
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center px-6 py-10">
      <h1 className="text-center text-3xl font-bold">Enter your class code</h1>
      <p className="mt-3 text-center text-lg text-gray-600 dark:text-gray-300">
        Type the two words your teacher showed you.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 w-full space-y-6">
        <div>
          <label htmlFor="animal" className="mb-2 block text-lg font-semibold">
            Animal
          </label>
          <input
            id="animal"
            value={animal}
            onChange={(e) => setAnimal(normalizeWord(e.target.value))}
            className="w-full rounded-xl border px-4 py-4 text-2xl"
            placeholder="otter"
            autoCapitalize="none"
            autoCorrect="off"
          />
        </div>

        <div>
          <label htmlFor="object" className="mb-2 block text-lg font-semibold">
            Object
          </label>
          <input
            id="object"
            value={object}
            onChange={(e) => setObject(normalizeWord(e.target.value))}
            className="w-full rounded-xl border px-4 py-4 text-2xl"
            placeholder="lantern"
            autoCapitalize="none"
            autoCorrect="off"
          />
        </div>

        <section className="rounded-2xl border p-4">
          <h2 className="text-lg font-semibold">Your code pictures</h2>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <PreviewCard title="Animal" src={animalPreview} alt={animal || "animal preview"} />
            <PreviewCard title="Object" src={objectPreview} alt={object || "object preview"} />
          </div>
        </section>

        {error ? <p className="text-base text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full rounded-xl bg-black px-4 py-4 text-xl font-semibold text-white disabled:opacity-40"
        >
          Open form
        </button>
      </form>
    </main>
  );
}

function PreviewCard({
  title,
  src,
  alt,
}: {
  title: string;
  src: string | null;
  alt: string;
}) {
  return (
    <div className="flex min-h-[180px] flex-col items-center justify-center rounded-xl bg-gray-50 p-4 dark:bg-gray-900">
      <div className="mb-2 text-base font-medium">{title}</div>
      {src ? (
        <Image src={src} alt={alt} width={96} height={96} />
      ) : (
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-200 text-sm text-gray-500 dark:bg-gray-700 dark:text-gray-300">
          waiting
        </div>
      )}
    </div>
  );
}

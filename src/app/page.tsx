"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { findWord, suggestWord } from "@/lib/forms/store";

export default function HomePage() {
  const [animal, setAnimal] = useState("");
  const [object, setObject] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const animalMatch = useMemo(() => findWord("animal", animal), [animal]);
  const objectMatch = useMemo(() => findWord("object", object), [object]);
  const animalSuggestion = useMemo(() => suggestWord("animal", animal), [animal]);
  const objectSuggestion = useMemo(() => suggestWord("object", object), [object]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const result = await fetch(`/api/codes/resolve?animal=${encodeURIComponent(animal)}&object=${encodeURIComponent(object)}`);
    const body = (await result.json()) as { status: string; message?: string; targetUrl?: string };

    if (body.status === "match" && body.targetUrl) {
      window.location.href = body.targetUrl;
      return;
    }

    setMessage(body.message ?? "Please check your code and try again.");
    setLoading(false);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center gap-6 px-4 py-8">
      <header className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Enter your class code</h1>
        <p className="text-muted-foreground">Type the two words your teacher showed you.</p>
      </header>

      <form className="space-y-5 rounded-xl border p-5 shadow-sm" onSubmit={onSubmit}>
        <div className="grid gap-2">
          <Label htmlFor="animal">Animal</Label>
          <Input
            id="animal"
            name="animal"
            placeholder="otter"
            value={animal}
            onChange={(event) => setAnimal(event.target.value)}
            autoComplete="off"
          />
          {!animalMatch && animalSuggestion ? (
            <p className="text-sm text-muted-foreground">Did you mean “{animalSuggestion.word}”?</p>
          ) : null}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="object">Object</Label>
          <Input
            id="object"
            name="object"
            placeholder="lantern"
            value={object}
            onChange={(event) => setObject(event.target.value)}
            autoComplete="off"
          />
          {!objectMatch && objectSuggestion ? (
            <p className="text-sm text-muted-foreground">Did you mean “{objectSuggestion.word}”?</p>
          ) : null}
        </div>

        <section className="space-y-2">
          <h2 className="font-medium">Your code pictures</h2>
          <div className="grid grid-cols-2 gap-3">
            <PreviewCard title="Animal" emoji={animalMatch?.emoji} fallback="?" />
            <PreviewCard title="Object" emoji={objectMatch?.emoji} fallback="?" />
          </div>
        </section>

        {message ? <p className="rounded-md bg-red-500/10 p-3 text-sm text-red-600">{message}</p> : null}

        <Button className="w-full py-6 text-base" type="submit" disabled={loading}>
          {loading ? "Checking..." : "Open form"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">Check the spelling and pictures from your teacher.</p>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Teacher? <Link href="/create" className="underline">Create a class code</Link>
      </p>
    </main>
  );
}

function PreviewCard({ title, emoji, fallback }: { title: string; emoji?: string; fallback: string }) {
  return (
    <div className="rounded-lg border bg-muted/30 p-4 text-center">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-2 text-5xl" aria-label={title}>
        {emoji ?? fallback}
      </p>
    </div>
  );
}

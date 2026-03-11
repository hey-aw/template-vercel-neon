"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type CreateResponse = {
  animalWord: string;
  objectWord: string;
  easyLink: string;
  qrValue: string;
  visuals: {
    animalEmoji?: string;
    objectEmoji?: string;
  };
};

export default function CreatePage() {
  const [targetUrl, setTargetUrl] = useState("");
  const [result, setResult] = useState<CreateResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const createCode = async () => {
    setLoading(true);
    setError(null);

    const response = await fetch("/api/codes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetUrl }),
    });

    const body = (await response.json()) as CreateResponse & { error?: string };

    if (!response.ok) {
      setError(body.error ?? "Unable to create code.");
      setResult(null);
      setLoading(false);
      return;
    }

    setResult(body);
    setLoading(false);
  };

  const instructions = result
    ? `Go to forms.eddolearning.com and type:\nAnimal: ${result.animalWord}\nObject: ${result.objectWord}`
    : "";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <header className="space-y-2">
        <p className="text-sm text-muted-foreground">
          <Link href="/" className="underline">← Back to student page</Link>
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Create a class code</h1>
        <p className="text-muted-foreground">Paste a Google Form link to make an easy classroom code.</p>
      </header>

      <section className="space-y-4 rounded-xl border p-5 shadow-sm">
        <div className="grid gap-2">
          <Label htmlFor="targetUrl">Google Form URL</Label>
          <Input
            id="targetUrl"
            placeholder="https://docs.google.com/forms/..."
            value={targetUrl}
            onChange={(event) => setTargetUrl(event.target.value)}
          />
        </div>
        <Button type="button" onClick={createCode} disabled={loading}>
          {loading ? "Creating..." : "Create code"}
        </Button>
        {error ? <p className="rounded-md bg-red-500/10 p-3 text-sm text-red-600">{error}</p> : null}
      </section>

      {result ? (
        <section className="space-y-4 rounded-xl border p-5 shadow-sm">
          <h2 className="text-xl font-semibold">Your class code</h2>
          <p className="text-2xl font-bold lowercase">
            {result.animalWord} {result.objectWord}
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border bg-muted/30 p-4 text-center text-5xl">{result.visuals.animalEmoji}</div>
            <div className="rounded-lg border bg-muted/30 p-4 text-center text-5xl">{result.visuals.objectEmoji}</div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => navigator.clipboard.writeText(instructions)}>
              Copy instructions
            </Button>
            <Button type="button" variant="outline" onClick={() => navigator.clipboard.writeText(result.easyLink)}>
              Copy easy link
            </Button>
            <Button type="button" variant="outline" asChild>
              <a href={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(result.qrValue)}`} target="_blank" rel="noreferrer">
                Download QR
              </a>
            </Button>
            <Button type="button" variant="outline" onClick={createCode}>
              Try another code
            </Button>
          </div>
        </section>
      ) : null}
    </main>
  );
}

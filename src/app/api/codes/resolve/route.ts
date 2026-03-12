import { NextResponse } from "next/server";
import { findWord, resolveRedirect, suggestWord } from "@/lib/forms/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const animalInput = searchParams.get("animal") ?? "";
  const objectInput = searchParams.get("object") ?? "";

  const animal = findWord("animal", animalInput);
  const object = findWord("object", objectInput);

  if (!animal || !object) {
    return NextResponse.json({
      status: "invalid-word",
      message: "We don’t recognize that word yet. Check the picture and spelling.",
      suggestions: {
        animal: !animal ? suggestWord("animal", animalInput)?.word ?? null : null,
        object: !object ? suggestWord("object", objectInput)?.word ?? null : null,
      },
    });
  }

  const redirect = resolveRedirect(animal.word, object.word);

  if (!redirect) {
    return NextResponse.json({
      status: "invalid-pair",
      message: "That class code wasn’t found. Check the two words from your teacher.",
    });
  }

  return NextResponse.json({
    status: "match",
    targetUrl: redirect.targetUrl,
    codePath: `/${animal.word}/${object.word}`,
  });
}

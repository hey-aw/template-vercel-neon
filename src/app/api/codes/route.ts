import { NextResponse } from "next/server";
import { createRedirectCode, findWord } from "@/lib/forms/store";

export async function POST(request: Request) {
  let body: { targetUrl?: string } = {};

  try {
    body = (await request.json()) as { targetUrl?: string };
  } catch {
    body = {};
  }

  if (!body.targetUrl) {
    return NextResponse.json({ error: "Google Form URL is required." }, { status: 400 });
  }

  try {
    const redirect = createRedirectCode(body.targetUrl);
    const animal = findWord("animal", redirect.animalWord);
    const object = findWord("object", redirect.objectWord);

    return NextResponse.json({
      id: redirect.id,
      animalWord: redirect.animalWord,
      objectWord: redirect.objectWord,
      targetUrl: redirect.targetUrl,
      codePath: `/${redirect.animalWord}/${redirect.objectWord}`,
      easyLink: `${request.headers.get("origin") ?? ""}/${redirect.animalWord}/${redirect.objectWord}`,
      qrValue: `${request.headers.get("origin") ?? ""}/go?animal=${redirect.animalWord}&object=${redirect.objectWord}`,
      visuals: {
        animalEmoji: animal?.emoji,
        objectEmoji: object?.emoji,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create code." },
      { status: 400 },
    );
  }
}

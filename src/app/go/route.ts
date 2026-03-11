import { NextResponse } from "next/server";
import { incrementClickCount, makeCodeKey, resolveRedirect } from "@/lib/forms/store";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const animal = searchParams.get("animal") ?? "";
  const object = searchParams.get("object") ?? "";
  const redirect = resolveRedirect(animal, object);

  if (!redirect) {
    return NextResponse.redirect(new URL(`/?error=not-found&animal=${animal}&object=${object}`, origin));
  }

  incrementClickCount(makeCodeKey(animal, object));
  return NextResponse.redirect(redirect.targetUrl, 302);
}

import { NextResponse } from "next/server";
import { incrementClickCount, makeCodeKey, resolveRedirect } from "@/lib/forms/store";

type RouteParams = {
  params: Promise<{ animal: string; object: string }>;
};

export async function GET(request: Request, { params }: RouteParams) {
  const { animal, object } = await params;
  const redirect = resolveRedirect(animal, object);

  if (!redirect) {
    return NextResponse.redirect(new URL(`/?error=not-found&animal=${animal}&object=${object}`, request.url));
  }

  incrementClickCount(makeCodeKey(animal, object));
  return NextResponse.redirect(redirect.targetUrl, 302);
}

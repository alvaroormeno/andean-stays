import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { redirectFromLegacyPeruDirectory } from "@/lib/stays-list";

const LOCALES = ["en", "es"];

function localeFromPath(pathname: string): string | undefined {
  return LOCALES.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const pathLocale = localeFromPath(pathname);
  const locale =
    pathLocale ??
    (request.headers.get("accept-language")?.toLowerCase().startsWith("es")
      ? "es"
      : "en");
  const localizedPath = pathLocale
    ? pathname
    : `/${locale}${pathname === "/" ? "" : pathname}`;

  if (localizedPath === `/${locale}/peru`) {
    const destination = redirectFromLegacyPeruDirectory(
      locale,
      request.nextUrl.searchParams,
    );
    if (destination) {
      return NextResponse.redirect(new URL(destination, request.url));
    }
  }

  if (pathLocale) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = localizedPath;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|images|favicon.ico|robots.txt|sitemap.xml).*)"],
};

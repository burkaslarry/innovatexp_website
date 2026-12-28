import { readFile } from "node:fs/promises";
import path from "node:path";
import { isValidLocale, LOCALES } from "@/lib/i18n-routing";

export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return new Response("Not found", { status: 404 });

  const html = await readFile(
    path.join(process.cwd(), "atelier-contact-combined.html"),
    "utf8",
  );
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

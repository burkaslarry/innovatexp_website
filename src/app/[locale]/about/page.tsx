import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPageContent } from "@/components/pages/AboutPageContent";
import { localeAlternates } from "@/lib/alternate-metadata";
import { isValidLocale, localeUsesChineseCopy, type AppLocale } from "@/lib/i18n-routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const zh = localeUsesChineseCopy(locale as AppLocale);
  return {
    title: zh ? "關於 Larry Lo｜InnovateXP" : "About Larry Lo | InnovateXP",
    description: zh
      ? "香港 AI 顧問 Larry Lo／InnovateXP：14 年 IT 交付經驗，技術集中 Sales Funnel、FAQ Design、Chatbot 與 GEO。InnovateXP 為 HKPC Digital DIY 平台技術夥伴之一。"
      : "Larry Lo, Hong Kong AI consultant: 14 years in IT delivery. Technical focus: Sales Funnel, FAQ Design, Chatbot and GEO. InnovateXP is an HKPC Digital DIY platform technology partner.",
    alternates: localeAlternates(locale, "/about"),
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  return <AboutPageContent />;
}

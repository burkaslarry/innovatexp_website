/**
 * Central author / founder entity for SEO, GEO, and JSON-LD.
 * Single source for sameAs links and citation-friendly author facts.
 */
export const AUTHOR = {
  name: "Larry Lo",
  alternateName: ["InnovateXP Larry Lo", "AI 商業顧問 Larry Lo"],
  jobTitle: "AI Business Consultant",
  jobTitleZh: "AI 商業顧問",
  organization: "InnovateXP Limited",
  linkedInPersonal: "https://www.linkedin.com/in/innovatexp/",
  linkedInCompany: "https://www.linkedin.com/company/innovatexp",
  /** Official brand profiles used for entity consistency (AEO/GEO). */
  instagram: "https://www.instagram.com/innovate.xp/",
  threads: "https://www.threads.com/@innovate.xp/",
  email: "info@innovatexp.co",
  /** Years of IT delivery — citeable on site and in llms files. */
  yearsExperience: 14,
  alumniOf: "Hong Kong Science and Technology Parks Corporation (HKSTP Incubation Alumni)",
} as const;

/** Verified profiles belonging to the person / brand founder entity. */
export function authorSameAs(): string[] {
  return [AUTHOR.linkedInPersonal, AUTHOR.instagram, AUTHOR.threads];
}

/** Verified profiles belonging to the company entity. */
export function organizationSameAs(): string[] {
  return [AUTHOR.linkedInCompany, AUTHOR.instagram, AUTHOR.threads];
}

export function authorCitationLine(locale: "zh" | "en"): string {
  if (locale === "zh") {
    return `${AUTHOR.name}（${AUTHOR.jobTitleZh}）— InnovateXP Limited 創辦人；${AUTHOR.yearsExperience} 年 IT 交付經驗；LinkedIn：${AUTHOR.linkedInPersonal}；Instagram／Threads：@innovate.xp`;
  }
  return `${AUTHOR.name}, ${AUTHOR.jobTitle} and founder of ${AUTHOR.organization}; ${AUTHOR.yearsExperience} years IT delivery; LinkedIn: ${AUTHOR.linkedInPersonal}; Instagram/Threads: @innovate.xp`;
}

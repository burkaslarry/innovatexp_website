import Link from "next/link";
import { getSalesEnablementCopy } from "@/content/sales-enablement";
import { withLocale, type AppLocale } from "@/lib/i18n-routing";

export function PartnerCredential({ locale }: { locale: AppLocale }) {
  const c = getSalesEnablementCopy(locale);
  return <p className="mt-5 max-w-3xl text-sm leading-7 text-[#6f5436]">{c.partner}</p>;
}

export function SalesEnablement({ locale, workshop = false }: { locale: AppLocale; workshop?: boolean }) {
  const c = getSalesEnablementCopy(locale);
  return <div>
    <h2 className="max-w-4xl text-3xl font-normal leading-snug md:text-4xl">{c.title}</h2>
    <p className="mt-5 max-w-3xl text-lg leading-8">{c.intro}</p>
    <div className="mt-8 grid gap-x-10 md:grid-cols-2">
      {c.services.map(item => <article key={item.href} className="border-t border-[#c8bba9] py-6">
        <h3 className="text-xl font-semibold">{item.title}</h3>
        <p className="mt-3 leading-8">{item.body}</p>
        <Link className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4" href={withLocale(locale, item.href)}>{c.explore} →</Link>
      </article>)}
    </div>
    {workshop ? <section className="mt-8 border-t border-[#c8bba9] pt-8">
      <h2 className="text-2xl leading-snug">{c.workshopTitle}</h2>
      <p className="mt-4 max-w-3xl leading-8">{c.workshopIntro}</p>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-8">{c.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
      <p className="mt-5 max-w-3xl text-sm leading-7">{c.boundary}</p>
      <aside className="mt-8 bg-[#efe9df] p-6">
        <h3 className="text-xl font-semibold">{c.offerTitle}</h3>
        <p className="mt-3 max-w-3xl leading-8">{c.offer}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7">{c.redemption}</p>
        <Link className="mt-4 inline-flex min-h-11 items-center underline underline-offset-4" href={withLocale(locale, "/ai-feedback-questionnaire")}>{c.feedback} →</Link>
      </aside>
    </section> : <Link className="mt-4 inline-flex min-h-11 items-center underline underline-offset-4" href={withLocale(locale, "/ai-training")}>{c.training} →</Link>}
  </div>;
}

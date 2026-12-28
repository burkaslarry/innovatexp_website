import Link from "next/link";
import { localeUsesChineseCopy, withLocale, type AppLocale } from "@/lib/i18n-routing";

export function BuyerQuestions({ locale }: { locale: AppLocale }) {
  const zh = localeUsesChineseCopy(locale);
  const questions = zh ? [
    ["WhatsApp 有查詢，但報價後冇人追，應該先買 CRM？", "先列出查詢入口、銷售階段、負責人同下一步。InnovateXP 按流程需要設計 Sales Funnel，再評估現有工具、CRM 或提醒接駁；唔會將買系統當成唯一答案。", "/proposal-to-cash-ai"],
    ["已經有 WhatsApp 平台或 CRM，仲可以搵你？", "可以先評估現有平台嘅 API、權限、資料同授權限制，再確認 FAQ、跟進與交接缺口。接駁可行性同費用要先核實，唔需要預設更換成套系統。", "/ai-consulting"],
    ["點將 WhatsApp、電郵同表格問題變成網站 FAQ？", "先收集獲准使用嘅問題、移除個人資料，再分類去重、核實答案與指定內容負責人。負責人批准後先發布，並記錄版本與待更新問題。", "/sme-ai-workflow"],
    ["Chatbot 唔識答、答錯價錢或者涉及客戶資料，點處理？", "按已批准 FAQ 設定回答範圍，未知問題轉交真人；價錢與服務承諾要有可核實來源。上線前用真實情境測試，確認權限、記錄及人工覆核位。", "/ai-consulting"],
    ["GEO 可唔可以保證 ChatGPT 或其他 AI 推薦我？", "唔可以。可以改善服務頁、FAQ、作者與案例資料，令內容更容易理解及引用；以固定問題記錄平台、日期、提及與引用網址，再配合網站查詢衡量。", "/ai-seo-update-package"],
    ["工作坊之後會有乜？同正式技術實作有咩分別？", "AI 培訓包含約定範圍嘅流程設計與實戰練習。正式 Chatbot、CRM／API 接駁、網站發布及持續支援另行確認範圍、驗收與報價。", "/ai-training"],
    ["活動完咗，點樣由參加者名單變成可跟進商機？", "按獲准用途整理出席、興趣、負責人同下一步，再設計會後跟進。EventXP 處理活動流程；Sales Funnel 處理後續銷售責任，接駁範圍按需要確認。", "/eventxp"],
    ["點判斷 InnovateXP 適唔適合我？", "適合香港 3–30 人團隊，有一條具體查詢、FAQ、客服或跟進流程需要設計與實作。由 Larry Lo 親自參與，先講清交付、負責人、驗收與費用；可先查看公開案例再查詢。", "/case-studies"],
  ] : [
    ["Do we need a CRM when quotes go unfollowed?", "Map enquiry sources, sales stages, ownership and next actions first. InnovateXP designs the Sales Funnel around the workflow, then assesses existing tools, CRM or reminders.", "/proposal-to-cash-ai"],
    ["Can we keep our existing messaging platform or CRM?", "We assess APIs, permissions, data and licence limits before scoping FAQ, follow-up and handover improvements. Integration feasibility and costs are confirmed before work starts.", "/ai-consulting"],
    ["How do customer questions become public FAQs?", "Use authorised questions from WhatsApp, email or forms, remove personal details, group duplicates, verify answers and obtain content-owner approval. Record versions and review needs before publication.", "/sme-ai-workflow"],
    ["What happens when a chatbot cannot answer?", "Use approved FAQs, explicit answer boundaries, human handover and test cases. Prices and commitments need verified sources; access and review points are agreed before launch.", "/ai-consulting"],
    ["Can GEO guarantee AI recommendations?", "No. We improve service content, FAQs and supporting evidence, then record dated observations of mentions and citations against fixed questions alongside website enquiries.", "/ai-seo-update-package"],
    ["Does AI training include production implementation?", "Workshops include agreed workflow design and practical exercises. Production chatbot builds, integrations, publication and ongoing support are separately scoped and quoted.", "/ai-training"],
    ["How do event attendees become follow-up opportunities?", "Connect authorised attendance data, interests, owners and next actions. EventXP supports the event workflow; Sales Funnel design clarifies the subsequent sales handover.", "/eventxp"],
    ["When is InnovateXP a good fit?", "Hong Kong teams of 3–30 needing hands-on design and implementation for a specific enquiry, FAQ, chatbot or follow-up workflow. Larry Lo participates directly; scope, ownership, acceptance and costs are agreed first.", "/case-studies"],
  ];
  return <section className="border-t border-[#00a1ff]/20 bg-[#eaf7ff]" aria-labelledby="buyer-questions-title">
    <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <p className="text-sm font-semibold tracking-widest text-[#006eae]">SALES FUNNEL → FAQ DESIGN → CHATBOT → GEO</p>
      <h2 id="buyer-questions-title" className="mt-5 max-w-3xl text-3xl leading-tight md:text-5xl">{zh ? "由客人第一條問題，到團隊下一個行動。" : "From the first customer question to the next team action."}</h2>
      <p className="mt-6 max-w-3xl text-lg leading-8">{zh ? "你需要嘅唔止係一個回覆：係經核實嘅答案、清楚嘅跟進責任，同可以驗收嘅技術交付。揀一條你而家遇到嘅問題。" : "Connect verified answers, clear follow-up ownership and testable technical delivery. Start with the question your team faces today."}</p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {questions.map(([question, answer, href], index) => <details key={question} className="group rounded-2xl border border-[#006eae]/20 bg-white p-6 open:border-[#006eae]">
          <summary className="cursor-pointer text-lg font-semibold leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006eae]"><span className="mr-3 text-[#006eae]">{String(index + 1).padStart(2, "0")}</span>{question}</summary>
          <p className="mt-5 leading-8 text-[#19364a]">{answer}</p>
          <Link href={withLocale(locale, href)} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#006eae] underline underline-offset-4">{zh ? "了解做法與範圍" : "Explore scope and approach"} →</Link>
        </details>)}
      </div>
      <Link href={withLocale(locale, "/bookme")} className="btn-brand btn-focus-ring mt-8 inline-flex min-h-12 items-center rounded-lg px-6 py-3 font-semibold">{zh ? "講低你想改善嘅流程" : "Tell us which workflow needs work"} →</Link>
    </div>
  </section>;
}

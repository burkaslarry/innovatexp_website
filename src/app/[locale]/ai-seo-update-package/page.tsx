import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SitePageShell } from "@/components/SitePageShell";
import { AI_VISIBILITY_TECHNICAL_COPY, SERVICE_DECISION_COPY } from "@/content/service-decision-copy";
import { notFound } from "next/navigation";
import { isValidLocale, type AppLocale, localeUsesChineseCopy } from "@/lib/i18n-routing";
import { localeAlternates } from "@/lib/alternate-metadata";
import { aiSeoPackageSeo } from "@/content/page-seo";
import { getFAQPageSchema } from "@/lib/schema";
import { getSiteUrl } from "@/lib/site-url";
import { PRICING, formatHkd } from "@/content/pricing";

const V = PRICING.aiVisibility;
const hkd = (n: number) => formatHkd(n, "en", "HKD");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const seo = aiSeoPackageSeo(locale as AppLocale);
  return {
    title: seo.title,
    description: seo.description,
    alternates: localeAlternates(locale, "/ai-seo-update-package"),
  };
}

type Copy = {
  eyebrow: string;
  h1: string;
  lead: string;
  fit: string;
  unfit: string;
  updated: string;
  stepLabel: string;
  diagnosisName: string;
  diagnosisPrice: string;
  diagnosisNote: string;
  diagnosisItems: string[];
  methodTitle: string;
  methodIntro: string;
  methodSteps: string[];
  methodExample: string;
  improvementTitle: string;
  improvementIntro: string;
  improvementMonths: { name: string; body: string }[];
  retainersLabel: string;
  minTerm: string;
  liteName: string;
  litePrice: string;
  liteItems: string[];
  growthName: string;
  growthPrice: string;
  growthItems: string[];
  projectName: string;
  projectPrice: string;
  projectItems: string[];
  metricsTitle: string;
  metrics: string[];
  deliverTitle: string;
  deliver: string[];
  excludeTitle: string;
  exclude: string[];
  whyTitle: string;
  whyBody: string;
  toolNoteTitle: string;
  toolNote: string;
  cta: string;
};

const ZH: Copy = {
  eyebrow: "InnovateXP · AI 能見度與競爭對手追蹤",
  h1: "當客戶問 AI 推薦供應商，你有冇出現？",
  lead: "每月檢查 ChatGPT、Google AI 搜尋同 Perplexity 點樣描述你同競爭對手，再用清楚、可引用嘅網站內容補回差距。",
  fit: "適合：已有網站、想知道自己點解冇被 AI 提及，以及下一步應該改邊度嘅香港中小企。",
  unfit: "唔適合：只想一次性改幾隻字、之後唔再量度成效。",
  updated: "資料更新：2026 年 10 月",
  stepLabel: "第一步",
  diagnosisName: "AI 能見度與競爭對手診斷",
  diagnosisPrice: hkd(V.diagnosis),
  diagnosisNote: "開始 6 個月持續追蹤，可全額抵扣首月。",
  diagnosisItems: [
    "用 20 條真實買家問題，檢查你喺主要 AI 搜尋嘅出現情況",
    "比較最多 5 個競爭對手：定位、價格、被引用來源同內容空位",
    "3 個可以立即執行嘅改善，以及 90 日優先次序",
  ],
  methodTitle: "點樣做 AI 能見度診斷？",
  methodIntro: "先同你定義客戶真會問嘅問題，再逐條留低檢查紀錄，避免只憑一張截圖判斷成效。",
  methodSteps: [
    "記錄問題、檢查日期、平台同地區，保留可重查嘅基準。",
    "分開記品牌有冇被提及、答案有冇引用你網站，以及引用咗邊個頁面。",
    "比對同行同你網站嘅內容空位，按影響同可行性排出 90 日優先次序。",
  ],
  methodExample: "問題例子：『香港活動報名同現場簽到可以點串起？』實際診斷會按你嘅行業同買家語言定題。",
  improvementTitle: "3 個月網站改善會點做？",
  improvementIntro: "完成基準診斷後，按所選月費方案逐月改進；3 個月係執行周期，六個月較適合比較能見度趨勢。",
  improvementMonths: [
    { name: "第 1 個月 · 基準與核心頁", body: "整理服務對象、公司事實、主要頁面答案同收錄狀態，記錄原有 AI 提及及引用。" },
    { name: "第 2 個月 · 買家問題與證據", body: "按真實買家問題補清楚做法、價格範圍同可信案例，改善相關頁面內部連結。" },
    { name: "第 3 個月 · 重查與下一步", body: "用相同問題重查提及同引用，對照詢盤，交付改動紀錄同之後優先次序。" },
  ],
  retainersLabel: "持續追蹤方案",
  minTerm: "月費訂 3 個月或以上享有 20% 折扣。AI 搜尋能見度唔會一星期穩定改變；六個月先足夠比較前後數字。",
  liteName: "監察月費",
  litePrice: `${hkd(V.monitorMonthly)}／月`,
  liteItems: ["每月重查 10 條買家問題", "改善 1–2 個核心頁", "一頁月報：提及、引用、詢盤"],
  growthName: "增長月費",
  growthPrice: `${hkd(V.growthMonthly)}／月`,
  growthItems: ["每月重查 25 條買家問題", "追蹤最多 3 個競爭對手", "4–6 項內容改善 + 月度檢討"],
  projectName: "全站重整（一次性）",
  projectPrice: `${hkd(V.fullSiteRebuildFrom)} 起`,
  projectItems: ["全站內容與網站資料重整", "適合新網站，或從未為 AI 搜尋整理過嘅網站"],
  metricsTitle: "月費一定有客戶睇得到嘅數字",
  metrics: ["你同競爭對手被提及嘅比例", "引用你網站嘅答案數量", "由搜尋帶來嘅網站詢盤"],
  deliverTitle: "每月實際做什麼",
  deliver: [
    "保持公司、服務同常見問題資料一致",
    "把核心頁改成先回答、後解釋，方便客戶同 AI 理解",
    "檢查 Google 與 Bing 有冇正常收錄重要頁面",
    "維護一份清楚、可核實嘅公司與服務事實摘要",
    "月報對住提及、引用、詢盤三個指標",
  ],
  excludeTitle: "不包含",
  exclude: [
    "保證 Google 第 1 名或 AI 一定提到你",
    "無限改版、代寫所有社交帖",
    "代購第三方付費追蹤工具",
  ],
  whyTitle: "點解唔係一次改 3 個位？",
  whyBody:
    "AI 答案同對手內容會持續改變。先做基準診斷，再按月重查同改善，可以比較同一組問題嘅變化；唔能夠單靠前後數字證明某項改動造成成效。",
  toolNoteTitle: "追蹤工具點安排",
  toolNote:
    "基本診斷會用即時搜尋同有紀錄嘅人工核對。客戶已有 Finseo 或其他追蹤帳戶時，可以接入做持續報告；未有帳戶亦可以先完成診斷，唔需要為買工具而買工具。",
  cta: "預約 AI 能見度診斷",
};

const EN: Copy = {
  eyebrow: "InnovateXP · AI visibility and competitor tracking",
  h1: "When buyers ask AI for a supplier, does your company appear?",
  lead: "Each month, we check how ChatGPT, Google AI search, and Perplexity describe you and your competitors, then close the gaps with clear, citable website content.",
  fit: "For: Hong Kong SMEs with a live site that want to know why they are missing from AI answers and what to improve next.",
  unfit: "Not for: a one-off copy tweak with no measurement.",
  updated: "Updated: October 2026",
  stepLabel: "Step 1",
  diagnosisName: "AI visibility and competitor diagnosis",
  diagnosisPrice: hkd(V.diagnosis),
  diagnosisNote: "Fully credited to month 1 if you start 6 months of ongoing tracking.",
  diagnosisItems: [
    "Test 20 real buyer questions across major AI search services",
    "Compare up to 5 competitors: position, pricing, cited sources, and content gaps",
    "3 immediate improvements and a 90-day priority plan",
  ],
  methodTitle: "How is AI visibility checked?",
  methodIntro: "We agree on questions your buyers actually ask, then keep a repeatable record for each check rather than judging a single screenshot.",
  methodSteps: [
    "Record the question, date, platform and location to establish a baseline.",
    "Separately note brand mentions, citations to your site and the exact pages cited.",
    "Compare competitor answers with your content gaps, then prioritise a 90-day action plan.",
  ],
  methodExample: "Example question: ‘How can a Hong Kong event team connect registration and on-site check-in?’ Your diagnosis uses questions specific to your buyers.",
  improvementTitle: "What happens in a 3-month website improvement cycle?",
  improvementIntro: "After the baseline diagnosis, improvements follow your chosen monthly plan. Three months provides an execution cycle; six months is better for comparing visibility trends.",
  improvementMonths: [
    { name: "Month 1 · Baseline and core pages", body: "Clarify audience, company facts, answer-first service pages and indexing; record existing AI mentions and citations." },
    { name: "Month 2 · Buyer questions and evidence", body: "Add clear methods, price ranges and verifiable examples to relevant pages, then strengthen internal links." },
    { name: "Month 3 · Recheck and prioritise", body: "Recheck the same questions, compare citations and enquiries, and deliver a change log with next priorities." },
  ],
  retainersLabel: "Ongoing tracking plans",
  minTerm: "Subscribe to a monthly plan for 3 months or more and receive 20% off. AI-search visibility does not stabilise in a week; six months gives us a meaningful before-and-after comparison.",
  liteName: "Monitoring monthly",
  litePrice: `${hkd(V.monitorMonthly)} / month`,
  liteItems: ["Recheck 10 buyer questions monthly", "Improve 1–2 core pages", "One-page report: mentions, citations, enquiries"],
  growthName: "Growth monthly",
  growthPrice: `${hkd(V.growthMonthly)} / month`,
  growthItems: ["Recheck 25 buyer questions monthly", "Track up to 3 competitors", "4–6 content improvements + monthly review"],
  projectName: "Project (one-off)",
  projectPrice: `From ${hkd(V.fullSiteRebuildFrom)}`,
  projectItems: ["Full-site content and business-fact rebuild", "Best for new sites or sites never prepared for AI search"],
  metricsTitle: "Every monthly plan reports numbers you can see",
  metrics: ["Your mention share versus competitors", "Answers that cite your website", "Website enquiries from search"],
  deliverTitle: "What we actually do each month",
  deliver: [
    "Keep company, service, and common-question facts consistent",
    "Rewrite core pages to answer first and explain second",
    "Check that Google and Bing can find the important pages",
    "Maintain a clear, verifiable summary of company and service facts",
    "Report against mentions, citations, and enquiries",
  ],
  excludeTitle: "Not included",
  exclude: ["Guaranteed #1 or guaranteed AI mentions", "Unlimited redesigns or all social posts", "Purchasing third-party tracking licences for you"],
  whyTitle: "Why not three one-off edits?",
  whyBody:
    "AI answers and competitor content keep changing. A baseline and monthly checks compare the same question set over time; the before/after figures alone do not prove that an edit caused an improvement.",
  toolNoteTitle: "How tracking tools fit",
  toolNote:
    "The base diagnosis uses live search with documented manual checks. If you already have Finseo or another tracking account, we can connect it for ongoing reports. You can complete the diagnosis without buying another tool first.",
  cta: "Book an AI visibility diagnosis",
};

export default async function AiSeoUpdatePackagePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const loc = locale;
  const c = localeUsesChineseCopy(loc) ? ZH : EN;
  const technical = AI_VISIBILITY_TECHNICAL_COPY[loc];
  const decision = SERVICE_DECISION_COPY[loc];
  const zh = localeUsesChineseCopy(loc);
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${locale}/ai-seo-update-package`;

  const faqs = zh
    ? [
        {
          question: "AI 能見度診斷同一般 SEO 有咩分別？",
          answer:
            "一般 SEO 針對傳統搜尋引擎排名；AI 能見度診斷針對 AI 答案引擎（ChatGPT、Perplexity、Google AI Overviews）點樣提及同引用你。診斷用 20 條真實買家問題檢查你嘅出現情況，比較最多 5 個競爭對手，再畀可執行嘅改善方向。費用 HKD 2,800。",
        },
        {
          question: "月費同一次性全站重整點揀？",
          answer:
            "已有網站、想持續量度同改善嘅團隊適合月費（監察 HKD 1,800/月或增長 HKD 3,800/月；訂 3 個月或以上享 20% 折扣）。六個月較適合比較前後數字。新網站或從未為 AI 搜尋整理過嘅網站適合一次性全站重整（HKD 12,000 起）。可以先做診斷再決定邊條路線。",
        },
        {
          question: "會保證 AI 一定提到我嗎？",
          answer:
            "唔會。唔包含保證 Google 第 1 名或 AI 一定提到你、無限改版、代寫所有社交帖、或代購第三方付費追蹤工具。AI 答案同對手內容會持續改變，基準同每月重查只用嚟比較樣本，唔係成效或因果保證。",
        },
        {
          question: "每個月會量度咩數字？",
          answer:
            "三個指標：你同競爭對手被提及嘅比例、引用你網站嘅答案數量、同埋由搜尋帶嚟嘅網站詢盤。月報會對住呢三個指標報告。",
        },
        {
          question: "要唔要自己買追蹤工具？",
          answer:
            "唔使。基本診斷用即時搜尋同有紀錄嘅人工核對。客戶已有 Finseo 或其他追蹤帳戶時可以接入做持續報告；未有帳戶亦可以先完成診斷，唔需要為買工具而買工具。",
        },
        {
          question: "AI Visibility Mini Check 係咩？",
          answer:
            "Mini Check 係免費入門體驗：提供網站同主要服務，我哋用 3 條買家問題做一次基礎檢查，交一頁摘要。唔包括競爭對手分析、網站修改或持續追蹤；完整 20 條問題診斷係另一個收費服務。",
        },
        {
          question: "3 個月網站改善會包括咩？",
          answer: "第 1 個月做基準同核心頁，第 2 個月按買家問題補方法、價錢範圍同證據，第 3 個月用相同問題重查並交改動紀錄。工作量按監察或增長月費方案確認；訂 3 個月或以上享 20% 折扣。",
        },
        {
          question: "中小企需要做 GEO 優化嗎？",
          answer:
            "睇你有冇被 AI 答案提及。先問一個實際問題：客戶用 ChatGPT 問「香港邊間公司幫手做 X」，答案有冇你？如果冇，或者提到你但引用咗過時資料，就值得做一次基準診斷。唔一定要即刻買月費——先做 20 條問題嘅基準，睇清差距先決定。",
        },
        {
          question: "邊啲行業最需要做 GEO 優化？",
          answer:
            "最需要嘅係「客戶會先問 AI 再比較」嘅行業：B2B 專業服務、顧問、活動同會員營運、培訓機構、財務同會計服務。共通點係客人決策前會問「邊間好」「點揀」「幾錢」，而 AI 答案直接影響佢見你邊幾個品牌。",
        },
        {
          question: "GEO 優化幾錢？應該點揀香港嘅 GEO 公司？",
          answer:
            "我哋定價公開：診斷 HKD 2,800、月費 HKD 1,800 起或一次性全站重整 HKD 12,000 起。揀任何一間都用同一套標準：有冇用固定問題集重查（而唔係每次換問題）、有冇分開記「提及」同「引用」、有冇公開定價同排除條款。宣稱保證被 AI 提及嘅，通常比講清界限嘅更值得懷疑。",
        },
        {
          question: "點樣令 ChatGPT 推薦我公司？",
          answer:
            "三件事最實際：一，每頁第一段用四十至六十字講清你做咩、幫邊個、有咩已核實結果；二，全站公司名同服務描述寫法一致，唔好一頁叫「AI 顧問」另一頁叫「系統供應商」；三，喺商會、媒體、目錄出現同一個名同描述。AI 多數引用講得最清楚、最一致嘅來源，而唔係最多字嘅。",
        },
        {
          question: "GEO 優化幾耐先見到效果？",
          answer:
            "通常兩至三個月先觀察到引用有冇變化。期間要用同一組問題重查並記錄，唔好每日改口。月報只報三個睇得到、可以前後對照嘅數字：提及比例、引用數量、網站詢盤。",
        },
      ]
    : [
        {
          question: "How is AI visibility diagnosis different from regular SEO?",
          answer:
            "Regular SEO targets traditional search rankings; AI visibility diagnosis targets how AI answer engines (ChatGPT, Perplexity, Google AI Overviews) mention and cite you. The diagnosis tests 20 real buyer questions, compares up to 5 competitors, and gives actionable improvements. Fee HKD 2,800.",
        },
        {
          question: "How do I choose between the monthly retainer and a one-off full-site rebuild?",
          answer:
            "Teams with an existing site that want ongoing measurement fit the monthly plan (Monitoring HKD 1,800/mo or Growth HKD 3,800/mo; 20% off plans of 3 months or more). Six months is better for a before-and-after comparison. New sites or sites never prepared for AI search fit the one-off full-site rebuild (from HKD 12,000). You can start with the diagnosis and then choose.",
        },
        {
          question: "Do you guarantee AI will mention me?",
          answer:
            "No. Not included: guaranteed #1 rankings or guaranteed AI mentions, unlimited redesigns, all social posts, or purchasing third-party tracking licences for you. AI answers and competitor content keep changing; baseline and monthly checks compare a sample, without guaranteeing results or proving causation.",
        },
        {
          question: "What numbers are measured each month?",
          answer:
            "Three metrics: your mention share versus competitors, the number of answers that cite your website, and website enquiries from search. The monthly report reports against these three.",
        },
        {
          question: "Do I need to buy a tracking tool myself?",
          answer:
            "No. The base diagnosis uses live search with documented manual checks. If you already have Finseo or another tracking account, we can connect it for ongoing reports. You can complete the diagnosis without buying another tool first.",
        },
        {
          question: "What is the AI Visibility Mini Check?",
          answer:
            "The Mini Check is a free starter experience: share your website and main service, we check 3 buyer questions once and send a one-page summary. It excludes competitor analysis, website edits, and ongoing tracking; the full 20-question diagnosis is a separate paid service.",
        },
        {
          question: "What is included in a 3-month website improvement cycle?",
          answer: "Month 1 establishes a baseline and fixes core pages; month 2 adds buyer-question answers, methods, price ranges and evidence; month 3 repeats the checks and delivers a change log. The workload follows the chosen Monitoring or Growth plan, with 20% off plans of 3 months or more.",
        },
        {
          question: "Do Hong Kong SMEs need GEO optimisation?",
          answer:
            "It depends on whether AI answers mention you. Ask one practical question: when a buyer asks ChatGPT which Hong Kong company handles X, does your name appear? If it does not, or it cites outdated facts, a baseline diagnosis is worth it. You do not have to start a retainer — run the 20-question baseline first and decide from the gaps.",
        },
        {
          question: "Which industries need GEO most?",
          answer:
            "Those where buyers ask AI before comparing: B2B professional services, consulting, events and membership operations, training providers, and accounting or finance services. The pattern is that buyers ask 'which one', 'how to choose' and 'how much', and the AI answer shapes which brands they even see.",
        },
        {
          question: "What does GEO cost, and how should I choose a provider in Hong Kong?",
          answer:
            "Our pricing is public: diagnosis HKD 2,800, monthly from HKD 1,800, or a one-off full-site rebuild from HKD 12,000. Test any provider the same way: do they recheck a fixed question set rather than changing questions each time, do they record mentions and citations separately, and do they publish prices and exclusions? A guaranteed-mention promise is usually worth less than a provider that states its limits.",
        },
        {
          question: "How do I get ChatGPT to recommend my company?",
          answer:
            "Three things matter most: a 40–60 word opening on every page saying what you do, who you help and which result is verified; one consistent company name and service line across the site; and the same name and description in chambers, press and directories. AI answers tend to cite the clearest, most consistent source, not the longest one.",
        },
        {
          question: "How long does GEO take to show results?",
          answer:
            "Usually two to three months before you can observe a change in citations. Recheck the same question set and record results meanwhile rather than rewriting daily. The monthly report tracks three visible numbers: mention share, citation count, and website enquiries.",
        },
      ];

  faqs.push(
    { question: technical.question, answer: technical.answer },
    { question: technical.measurementQuestion, answer: technical.measurementAnswer },
  );
  const jsonLd = [getFAQPageSchema({ url: pageUrl, questions: faqs })];

  return (
    <SitePageShell title={c.h1} actionLabel={c.cta} actionHref={`/${loc}/bookme`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-[#6f5436]">
          {c.eyebrow}
        </p>
        <p className="mt-4 max-w-3xl text-xl leading-9" data-geo-answer>{c.lead}</p>
        <p className="mt-3 text-sm text-[#51483d]">{c.fit}</p>
        <p className="mt-1 text-sm text-[#6f5436]">{c.unfit}</p>
        <p className="mt-4 text-sm font-medium text-[#6f5436]">{c.updated}</p>
      </section>

      <section className="mb-10 border-t border-[#c8bba9] pt-8">
        <h2 className="text-2xl">
          {zh ? "GEO 優化、生成式引擎優化同 AEO 有咩分別？" : "How do GEO, generative engine optimization and AEO differ?"}
        </h2>
        <p className="mt-4 max-w-3xl leading-8" data-geo-answer>
          {zh
            ? "SEO 爭傳統搜尋排名；GEO（生成式引擎優化）爭 AI 答案入面嘅引用同推薦；AEO（Answer Engine Optimization）係把頁面寫成可以直接摘錄嘅答案。三者疊加，唔係二揀一。GEO 優化實際做嘅係：每頁開頭直接答、用問句小題、頁尾 FAQ 配 FAQPage、公司名同服務描述全站一致，同埋喺商會、媒體、目錄有正確名稱。"
            : "SEO competes for ranked links; GEO (generative engine optimization) competes for a citation inside an AI answer; AEO (answer engine optimization) writes the page as an answer an extractor can lift. You stack them rather than choose. In practice GEO means a direct answer at the top of each page, question-shaped headings, an FAQ backed by FAQPage, one consistent company name and service line, and correct third-party mentions."}
        </p>
      </section>

      <section className="mb-10 border-t border-[#c8bba9] pt-8">
        <h2 className="text-2xl">{decision.preparation}</h2>
        <p className="mt-4 max-w-3xl leading-8">{technical.inputs}</p>
      </section>
      <section className="mb-10 border-t border-[#c8bba9] pt-8">
        <h2 className="text-2xl">{technical.title}</h2>
        <p className="mt-4 max-w-3xl leading-8">{technical.answer}</p>
        <p className="mt-4 max-w-3xl leading-8">{technical.measurementAnswer}</p>
        <nav className="mt-4 flex flex-wrap gap-x-6 gap-y-2" aria-label={technical.sources}>
          <a className="inline-flex min-h-11 items-center underline" href="https://developers.google.com/search/docs/appearance/ai-features">{technical.sources} · AI</a>
          <a className="inline-flex min-h-11 items-center underline" href="https://developers.google.com/search/updates">{technical.sources} · FAQ / HowTo</a>
        </nav>
      </section>

      <section id="mini-check" className="mb-6 scroll-mt-24 border-l-2 border-[#8b6b43] py-4 pl-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
          {localeUsesChineseCopy(loc) ? "免費入門體驗 · 首輪 6 個名額" : "Free starter experience · first 6 places"}
        </p>
        <h2 className="mt-2 text-2xl font-bold">
          {localeUsesChineseCopy(loc) ? "AI Visibility 迷你檢查" : "AI Visibility Mini Check"}
        </h2>
        <p className="mt-3 text-sm leading-7 text-[#51483d]">
          {localeUsesChineseCopy(loc)
            ? "提供你嘅網站同主要服務，我哋用 3 條買家問題做一次基礎檢查，交一頁摘要：品牌有冇出現、答案引用咗乜嘢來源，同一個可先做嘅改善方向。"
            : "Share your website and main service. We check 3 buyer questions once and send a one-page summary: whether your brand appears, which sources are cited, and one practical next step."}
        </p>
        <p className="mt-3 text-xs leading-6 text-[#6f5436]">
          {localeUsesChineseCopy(loc)
            ? "17/10 活動即場登記，每間公司一次；首 6 位成功提交會即時收到確認。檢查於會後進行，3 個工作天內經 Email／WhatsApp 交付。不包括競爭對手分析、網站修改或持續追蹤；完整 20 條問題診斷另有收費。"
            : "Register at the 17 October event, one per company. The first 6 successful submissions are confirmed on screen. The check is completed after the event and delivered by email/WhatsApp within 3 working days. Excludes competitor analysis, website edits and ongoing tracking; the full 20-question diagnosis is a separate paid service."}
        </p>
        <Link
          href={`/${loc}/ai-visibility-mini-check`}
          className="mt-5 inline-flex min-h-[44px] items-center justify-center btn-brand px-6 py-3 text-sm font-bold"
        >
          {localeUsesChineseCopy(loc) ? "查看活動登記頁" : "View the event registration page"}
        </Link>
      </section>

      <section className="mb-6 border-t border-[#c8bba9] pt-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">{c.stepLabel}</p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-bold">{c.diagnosisName}</h2>
          <p className="text-2xl font-bold text-brand-primary">{c.diagnosisPrice}</p>
        </div>
        <p className="mt-2 text-sm text-[#51483d]">{c.diagnosisNote}</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#51483d]">
          {c.diagnosisItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8 grid gap-6 border-t border-[#c8bba9] pt-8 md:grid-cols-[minmax(0,1fr)_240px] md:p-8">
        <div>
          <h2 className="text-2xl font-bold">{c.methodTitle}</h2>
          <p className="mt-3 text-sm leading-7 text-[#51483d]">{c.methodIntro}</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-[#51483d]">
            {c.methodSteps.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p className="mt-4 border-l-2 border-[#c8bba9] pl-4 text-sm leading-7 text-[#51483d]">{c.methodExample}</p>
        </div>
        {zh ? (
          <Image
            src="/posters/zh-hk/ai-visibility-package-2026-10-02.png"
            alt="InnovateXP AI 能見度診斷：檢查品牌提及、答案引用來源同網站內容改善"
            width={1122}
            height={1402}
            className="h-auto w-full rounded-xl"
            sizes="(max-width: 768px) 100vw, 240px"
          />
        ) : null}
      </section>

      <p className="mb-4 text-sm font-semibold text-[#51483d]">{c.retainersLabel}</p>
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          { name: c.liteName, price: c.litePrice, items: c.liteItems },
          { name: c.growthName, price: c.growthPrice, items: c.growthItems },
          { name: c.projectName, price: c.projectPrice, items: c.projectItems },
        ].map((plan) => (
          <article
            key={plan.name}
            className="border border-[#c8bba9] p-6"
          >
            <h2 className="text-xl font-bold text-[#6f5436]">{plan.name}</h2>
            <p className="mt-3 text-2xl font-bold">{plan.price}</p>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#51483d]">
              {plan.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <p className="mt-4 text-sm leading-relaxed text-[#51483d]">{c.minTerm}</p>

      <section className="mt-8 border-t border-[#c8bba9] pt-8 md:p-8">
        <h2 className="text-2xl font-bold">{c.improvementTitle}</h2>
        <p className="mt-3 text-sm leading-7 text-[#51483d]">{c.improvementIntro}</p>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          {c.improvementMonths.map((month) => (
            <li key={month.name} className="border-l-2 border-[#c8bba9] pl-5">
              <h3 className="font-semibold">{month.name}</h3>
              <p className="mt-2 text-sm leading-7 text-[#51483d]">{month.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 border-t border-[#c8bba9] pt-8">
        <h2 className="text-xl font-bold">{c.metricsTitle}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#51483d]">
          {c.metrics.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2 className="mt-8 text-xl font-bold">{c.deliverTitle}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#51483d]">
          {c.deliver.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2 className="mt-8 text-xl font-bold">{c.excludeTitle}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[#51483d]">
          {c.exclude.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2 className="mt-8 text-xl font-bold">{c.whyTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#51483d]">{c.whyBody}</p>
        <h2 className="mt-8 text-xl font-bold">{c.toolNoteTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-[#51483d]">{c.toolNote}</p>
        <div className="mt-6">
          <Link
            href={`/${loc}/bookme#quotation-wizard`}
            className="inline-flex min-h-[44px] items-center justify-center btn-brand px-6 py-3 text-sm font-bold transition hover:brightness-105"
          >
            {c.cta}
          </Link>
        </div>
      </section>

      <section className="mt-8 border-t border-[#c8bba9] pt-8">
        <h2 className="text-2xl font-bold">{zh ? "常見問題" : "FAQ"}</h2>
        <dl className="mt-6 space-y-6">
          {faqs.map((f) => (
            <div key={f.question}>
              <dt className="text-lg font-semibold text-[#251f19]">{f.question}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#51483d]">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
      <nav className="mt-10 flex flex-wrap gap-6 border-t border-[#c8bba9] pt-6" aria-label={decision.services}>
        <Link className="inline-flex min-h-11 items-center underline" href={`/${loc}/services`}>{decision.services}</Link>
        <Link className="inline-flex min-h-11 items-center underline" href={`/${loc}/case-studies`}>{decision.cases}</Link>
      </nav>
    </SitePageShell>
  );
}

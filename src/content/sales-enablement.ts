import { localeUsesChineseCopy, type AppLocale } from "@/lib/i18n-routing";

// Partner status is supplied by the owner with a screenshot of the platform directory.
// It describes the company listing, not individual certification or endorsement.
export function getSalesEnablementCopy(locale: AppLocale) {
  const zh = localeUsesChineseCopy(locale);
  return zh ? {
    title: "Sales Funnel・FAQ Design・Chatbot・GEO｜InnovateXP",
    intro: "香港 AI 顧問公司 InnovateXP，技術集中銷售漏斗設計、FAQ 知識整理、Chatbot 建置同 GEO 內容改善，按需要結合工作流程自動化與 AI 培訓。",
    partner: "InnovateXP 為香港生產力促進局（HKPC）「數碼不求人 Digital DIY」平台技術夥伴之一。",
    partnerNote: "平台技術夥伴身份不代表個人認證，亦不代表 HKPC 對個別服務或成效作出擔保。",
    services: [
      { title: "銷售跟進｜每次查詢都有負責人", body: "整理查詢入口、跟進階段、責任同下一步，再按需要加入提醒、訊息草稿或 CRM 接駁。", href: "/proposal-to-cash-ai" },
      { title: "FAQ 知識整理｜將常見問題變成一致答案", body: "由已移除個人資料嘅真實查詢開始，分類、起草、核實，再由內容負責人批准公開；唔會將客戶對話直接放上網。", href: "/sme-ai-workflow" },
      { title: "AI 客服 Chatbot｜識答，亦識轉交真人", body: "按經確認嘅 FAQ 建立虛擬客服，界定回答範圍、未知問題、轉交真人同測試情境。正式建置及系統接駁另行報價。", href: "/ai-consulting" },
      { title: "GEO 能見度｜幫買家同 AI 理解你", body: "改善服務內容、FAQ 同可信證據，記錄問題、平台、日期及引用網址，比較品牌提及、引用與查詢；不保證排名、AI 推薦或成交。", href: "/ai-seo-update-package" },
    ],
    explore: "了解服務",
    workshopTitle: "AI 銷售跟進實戰工作坊｜包含流程設計",
    workshopIntro: "唔止示範工具。按事前確認範圍，帶真實工作情境練習，整理流程、負責人、人工審批位同下一步。",
    deliverables: ["課前需求問卷與工作情境確認。", "銷售跟進／客戶查詢流程設計及實戰練習。", "按約定模組整理跟進訊息、FAQ 或 Chatbot 練習初稿。", "課後回饋問卷，了解未解決問題與後續支援需要。"],
    boundary: "工作坊包含約定範圍嘅流程設計，唔等於正式系統上線。Chatbot 建置、CRM／WhatsApp／API 接駁、網站發布、持續支援及第三方費用另行確認及報價。",
    offerTitle: "完成課後回饋，下次服務九折",
    offer: "只限已參加工作坊並完成課後回饋問卷嘅客戶，於下一次購買 InnovateXP 服務時享九折；不適用於今次工作坊。正面或負面意見均可，毋須提供公開好評，亦毋須授權公開案例。",
    redemption: "下次查詢服務時，請提供參與工作坊及提交問卷嘅資料，方便我哋核對及於報價確認優惠；本頁不會自動套用結帳折扣。",
    feedback: "填寫課後回饋問卷",
    training: "了解工作坊",
  } : {
    title: "Sales Funnel・FAQ Design・Chatbot・GEO | InnovateXP",
    intro: "InnovateXP is an AI consulting firm for Hong Kong SMEs. Our technical focus is sales funnel design, approved FAQ knowledge, chatbot implementation and GEO content, supported by workflow automation and practical AI training.",
    partner: "InnovateXP is listed as a technology partner on HKPC’s Digital DIY platform.",
    partnerNote: "Platform partner status is not individual certification or an HKPC guarantee of specific services or outcomes.",
    services: [
      { title: "Sales follow-up | An owner for every enquiry", body: "Clarify enquiry channels, stages, ownership and next actions before adding reminders, message drafts or CRM integrations.", href: "/proposal-to-cash-ai" },
      { title: "FAQ knowledge | Consistent, approved answers", body: "Classify anonymised customer questions, draft and verify answers, then obtain content-owner approval before publication. Private conversations are not published directly.", href: "/sme-ai-workflow" },
      { title: "AI customer-service chatbot | Answer or hand over", body: "Build from approved FAQs with clear answer boundaries, unknown-question handling, human handover and test scenarios. Production builds and integrations are quoted separately.", href: "/ai-consulting" },
      { title: "GEO visibility | Make your expertise understandable", body: "Improve service content, FAQs and evidence. Record questions, platforms, dates and cited URLs; distinguish mentions, citations and enquiries. No ranking, AI recommendation or sales guarantee.", href: "/ai-seo-update-package" },
    ],
    explore: "Explore the service",
    workshopTitle: "Practical AI sales follow-up workshop | Workflow design included",
    workshopIntro: "More than a tool demonstration: practise real work and clarify the process, owner, human approval points and next actions within the agreed scope.",
    deliverables: ["Pre-workshop needs questionnaire and scenario selection.", "Sales follow-up / customer-enquiry workflow design and hands-on practice.", "Follow-up message, FAQ or chatbot exercise drafts for the agreed modules.", "Post-workshop feedback questionnaire to identify remaining questions and support needs."],
    boundary: "Agreed workflow design is included; production deployment is not. Chatbot builds, CRM / WhatsApp / API integrations, website publishing, ongoing support and third-party costs are scoped and quoted separately.",
    offerTitle: "Complete workshop feedback. Get 10% off your next service.",
    offer: "Only customers who attended a workshop and completed the post-workshop feedback questionnaire receive 10% off their next InnovateXP service purchase—not the current workshop. Positive and negative feedback both qualify; no public review or case-study permission is required.",
    redemption: "When enquiring about your next service, provide your workshop and feedback-submission details so we can verify eligibility and confirm the discount in your quote. This page does not apply an automatic checkout discount.",
    feedback: "Complete post-workshop feedback",
    training: "Explore the workshop",
  };
}

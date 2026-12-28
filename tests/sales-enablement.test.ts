import { test } from "node:test";
import assert from "node:assert/strict";
import { getSalesEnablementCopy } from "../src/content/sales-enablement";
import { getServicePage } from "../src/content/service-pages";
import { getFeedbackCopy } from "../src/content/questionnaires/feedback";

for (const locale of ["en", "zh-hk", "zh-tw"] as const) {
  test(`${locale}: workshop content and metadata describe the confirmed offer`, () => {
    const copy = getSalesEnablementCopy(locale);
    const page = getServicePage("ai-training", locale);
    assert.equal(copy.services.length, 4);
    assert.match(copy.partner, /HKPC/);
    assert.match(copy.partner, /Digital DIY/);
    assert.deepEqual(page.deliverables, copy.deliverables);
    assert.ok(page.faqs.some(faq => faq.answer.includes(copy.offer)));
    assert.ok(page.relatedLinks.some(link => link.href === "/ai-feedback-questionnaire"));
    assert.match(page.metaDescription, /workflow design|流程設計/);
    assert.doesNotMatch(copy.offer, /90|認證專家|certified expert/);
  });

  test(`${locale}: feedback keeps case permission optional and discounts workshop-only`, () => {
    const copy = getFeedbackCopy(locale);
    assert.equal(copy.questions.find(field => field.id === "caseStudy")?.required, false);
    assert.equal(copy.questions.find(field => field.id === "email")?.required, false);
    assert.match(copy.intro, /10%|九折/);
    assert.match(copy.intro, /Workshop customers|已參加工作坊/);
    assert.doesNotMatch(copy.successBody, /may qualify|折扣參考/);
  });
}

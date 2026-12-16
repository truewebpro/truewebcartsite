"use client";
// src/app/partners/HireForm.tsx: "Get matched" (the full form) and Contact on a partner's page (short form).
import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitHire, type HireState } from "./hire-actions";
import { BUDGETS, NEEDS, TIMINGS } from "./hire-data";

const INITIAL: HireState = { status: "idle", message: "" };

function Err({ id, text }: { id: string; text?: string }) {
  return text ? <p id={id} className="text-[13px] font-bold text-[#D92A04]">{text}</p> : null;
}

function Choice({ name, label, items, def }: { name: string; label: string; items: [string, string][]; def?: string }) {
  return (
    <fieldset className="gx-field gx-choice">
      <legend className="gx-label">{label}</legend>
      <div>
        {items.map(([v, t]) => (
          <label key={v}>
            <input type="radio" name={name} value={v} defaultChecked={def === v} />
            <span>{t}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function HireForm({ partner }: { partner?: { slug: string; company: string } }) {
  const [state, action, pending] = useActionState(submitHire, INITIAL);
  const e = state.fieldErrors ?? {};
  const id = partner ? "hc" : "hf";

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 py-6" role="status">
        <CheckCircle2 className="w-10 h-10 text-[var(--gx-green)]" aria-hidden />
        <p className="text-[18px] font-bold text-[var(--gx-text)]">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {partner && <input type="hidden" name="partner" value={partner.slug} />}
      {state.status === "error" && !state.fieldErrors && <p role="alert" className="mb-4 text-[14px] font-bold text-[#D92A04]">{state.message}</p>}
      {e.partner && <p role="alert" className="mb-4 text-[14px] font-bold text-[#D92A04]">{e.partner}</p>}

      <Choice name="need" label="What do you need?" items={NEEDS} def={partner ? "shop" : undefined} />
      <Err id={`${id}-need-e`} text={e.need} />
      {!partner && (
        <>
          <Choice name="budget" label="Budget" items={BUDGETS} />
          <div className="gx-row2 mt-4">
            <div className="gx-field">
              <label htmlFor={`${id}-timing`}>When do you want to start?</label>
              <select id={`${id}-timing`} name="timing" defaultValue="month">
                {TIMINGS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
              </select>
            </div>
            <div className="gx-field">
              <label htmlFor={`${id}-country`}>Your country</label>
              <input id={`${id}-country`} name="country" type="text" autoComplete="country-name" defaultValue="United Kingdom" />
            </div>
          </div>
        </>
      )}
      <div className="gx-field mt-4">
        <label htmlFor={`${id}-details`}>{partner ? "Tell them more" : "Tell us about your business"}</label>
        <textarea id={`${id}-details`} name="details" rows={partner ? 3 : 4} placeholder={partner ? "A new online shop for our bakery, with click and collect." : "What you sell, roughly how many products, and anything you need."} aria-invalid={!!e.details} aria-describedby={e.details ? `${id}-details-e` : undefined} />
        <Err id={`${id}-details-e`} text={e.details} />
      </div>
      <div className="gx-row2 mt-4">
        <div className="gx-field">
          <label htmlFor={`${id}-name`}>Your name</label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" aria-invalid={!!e.name} aria-describedby={e.name ? `${id}-name-e` : undefined} />
          <Err id={`${id}-name-e`} text={e.name} />
        </div>
        <div className="gx-field">
          <label htmlFor={`${id}-business`}>Business name (optional)</label>
          <input id={`${id}-business`} name="business" type="text" autoComplete="organization" />
        </div>
      </div>
      <div className="gx-row2 mt-4">
        <div className="gx-field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" aria-invalid={!!e.email} aria-describedby={e.email ? `${id}-email-e` : undefined} />
          <Err id={`${id}-email-e`} text={e.email} />
        </div>
        <div className="gx-field">
          <label htmlFor={`${id}-phone`}>Phone (optional)</label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" />
        </div>
      </div>
      <label className="gx-consent mt-4">
        <input type="checkbox" name="consent" aria-invalid={!!e.consent} aria-describedby={e.consent ? `${id}-consent-e` : undefined} />
        <span>{partner ? `Share my details with ${partner.company} so they can contact me.` : "Share my details with the partners TrueWebCart picks for me, so they can contact me."}</span>
      </label>
      <Err id={`${id}-consent-e`} text={e.consent} />
      <button type="submit" disabled={pending} className="gx-btn gx-o w-full mt-5 cursor-pointer disabled:opacity-70">
        {pending ? "Sending…" : partner ? `Send to ${partner.company}` : "Find me a partner"}
      </button>
    </form>
  );
}

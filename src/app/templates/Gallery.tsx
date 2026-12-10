// src/app/templates/Gallery.tsx
// Template gallery: website or shop tabs, category chips, cards and a preview window.
"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SIGNUP_URL } from "../site/links";
import { TEMPLATES, type Tpl } from "./data";

const LOOKS = ["Clean", "Bold", "Boutique"];
const designUrl = (key: string) => `${SIGNUP_URL}?type=website&template=${encodeURIComponent(key)}`;

export default function Gallery() {
  const [type, setType] = useState<"web" | "shop">("web");
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Tpl | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const cats = ["All", ...TEMPLATES.map((t) => t.cat)];
  const list = TEMPLATES.filter((t) => cat === "All" || t.cat === cat);

  return (
    <>
      <div className="tg-seg" role="group" aria-label="Template type">
        <button type="button" aria-pressed={type === "web"} onClick={() => setType("web")}>Business websites</button>
        <button type="button" aria-pressed={type === "shop"} onClick={() => setType("shop")}>Online shops</button>
      </div>

      {type === "web" ? (
        <>
          <div className="tg-chips" role="group" aria-label="Kind of business">
            {cats.map((c) => (
              <button key={c} type="button" className="tg-chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="tg-grid">
            {list.map((t) => (
              <article key={t.key} className="tg-card">
                <div className="tg-shot">
                  <Image src={t.imgs[0]} alt={`${t.name} template`} fill sizes="(max-width:640px) 100vw, (max-width:960px) 50vw, 380px" className="object-cover" />
                  <div className="tg-over">
                    <b>{t.hero}</b>
                    <span className="tg-dots" aria-hidden><i style={{ background: t.primary }} /><i style={{ background: t.accent }} /></span>
                  </div>
                </div>
                <div className="tg-body">
                  <div className="tg-row"><h3>{t.name}</h3><span className="tg-free">Free</span></div>
                  <p className="tg-cat">{t.cat}</p>
                  <p className="tg-pages">{t.pages.length} pages: {t.pages.join(", ")}</p>
                  <div className="tg-acts">
                    <button type="button" className="gx-btn gx-g gx-sm" onClick={() => setOpen(t)}>Preview</button>
                    <a className="gx-btn gx-o gx-sm" href={designUrl(t.key)}>Use this design</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="tg-note">Three looks for online shops, each shown with products for your category.</p>
          <div className="tg-grid">
            {LOOKS.map((n) => (
              <article key={n} className="tg-card">
                <div className="tg-shot tg-empty">Coming soon</div>
                <div className="tg-body">
                  <div className="tg-row"><h3>{n}</h3><span className="tg-free tg-soon">Soon</span></div>
                  <p className="tg-cat">Online shop</p>
                  <div className="tg-acts"><a className="gx-btn gx-o gx-sm" href={`${SIGNUP_URL}?type=shop`}>Start a shop free</a></div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <dialog ref={dlg} className="tg-dlg" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }} aria-label={open ? `${open.name} preview` : "Preview"}>
        {open && (
          <div className="tg-box">
            <div className="tg-top">
              <div><b>{open.name}</b> <span className="tg-cat">{open.cat}</span></div>
              <div className="tg-acts !mt-0 !pt-0">
                <a className="gx-btn gx-o gx-sm" href={designUrl(open.key)}>Use this design</a>
                <button type="button" className="gx-btn gx-g gx-sm" onClick={() => setOpen(null)}>Close</button>
              </div>
            </div>
            <div className="tg-hero">
              <Image src={open.imgs[0]} alt="" fill sizes="1000px" className="object-cover" />
              <div className="tg-text">
                <small>{open.brand}</small>
                <h4>{open.hero}</h4>
                <span className="tg-sbtn" style={{ background: open.accent, color: open.primary }}>Get started</span>
              </div>
            </div>
            <div className="tg-split">
              <div className="tg-pic"><Image src={open.imgs[2] ?? open.imgs[0]} alt="" fill sizes="480px" className="object-cover" /></div>
              <div>
                <h4 style={{ color: open.primary }}>About {open.brand}</h4>
                <p>{open.desc}</p>
                <div className="tg-pic tg-wide"><Image src={open.imgs[1] ?? open.imgs[0]} alt="" fill sizes="480px" className="object-cover" /></div>
              </div>
            </div>
            <p className="tg-fine">Your name, colours and logo go on it when you start. Pages: {open.pages.join(", ")}.</p>
          </div>
        )}
      </dialog>
    </>
  );
}

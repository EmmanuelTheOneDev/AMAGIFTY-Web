"use client";

import { useState } from "react";
import { socialPlatforms } from "@/lib/content";
import { buildWhatsAppUrl, socialQuoteMessage } from "@/lib/whatsapp";

const services = [
  "Content creation / reels",
  "Posting and scheduling",
  "Captions and copy",
  "Community / comment management",
  "Page/account management",
  "Other / not sure yet",
] as const;

export function SocialQuoteForm() {
  const [form, setForm] = useState<Record<string, string>>({
    name: "", phone: "", clientType: "", engagement: "", profileLinks: "", contentSource: "", workflow: "", services: "", start: "", budget: "", goals: "",
  });
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [review, setReview] = useState(false);

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const toggle = (value: string, list: string[], set: (v: string[]) => void) =>
    set(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);

  const prepared = {
    ...form,
    platforms: platforms.join(", "),
    services: selectedServices.join(", "),
  };
  const message = socialQuoteMessage(prepared);
  const href = buildWhatsAppUrl(message);

  function validate() {
    if (!form.name.trim() || !form.phone.trim() || !form.clientType || platforms.length === 0) {
      setError("Please complete your name, phone/WhatsApp, who you are enquiring as, and select at least one platform.");
      setReview(false);
      return false;
    }
    setError("");
    return true;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setReview(true);
  }

  function handleWhatsAppClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!validate()) {
      e.preventDefault();
    }
  }

  return (
    <form className="form-shell" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="sq-name">Your name *</label>
          <input id="sq-name" className="input" value={form.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="sq-phone">Phone / WhatsApp *</label>
          <input id="sq-phone" className="input" value={form.phone} onChange={(e) => update("phone", e.target.value)} autoComplete="tel" />
        </div>
        <div className="field field-full">
          <label htmlFor="sq-type">I am enquiring as *</label>
          <select id="sq-type" className="select" value={form.clientType} onChange={(e) => update("clientType", e.target.value)}>
            <option value="">Select one</option>
            <option value="Individual / personal account">Individual / personal account</option>
            <option value="Creator / brand">Creator / brand</option>
            <option value="Business / organisation">Business / organisation</option>
          </select>
        </div>
        <div className="field field-full">
          <label htmlFor="sq-engagement">Engagement type</label>
          <select id="sq-engagement" className="select" value={form.engagement} onChange={(e) => update("engagement", e.target.value)}>
            <option value="">Not sure yet</option>
            <option value="Monthly retainer">Monthly retainer</option>
            <option value="One-time project">One-time project</option>
          </select>
          <span className="field-hint">Both monthly retainers and one-time projects are supported. Pricing is quoted individually.</span>
        </div>
        <div className="field field-full">
          <span className="field-label">Platform(s) *</span>
          <div className="check-grid cols-2">
            {socialPlatforms.map((p) => (
              <label className="check-item" key={p}>
                <input
                  type="checkbox"
                  checked={platforms.includes(p)}
                  onChange={() => toggle(p, platforms, setPlatforms)}
                />
                <span>{p}</span>
              </label>
            ))}
          </div>
          <span className="field-hint">Select one or more.</span>
        </div>
        <div className="field field-full">
          <label htmlFor="sq-links">Current profile links (optional)</label>
          <input id="sq-links" className="input" value={form.profileLinks} onChange={(e) => update("profileLinks", e.target.value)} placeholder="Paste your Instagram, TikTok, Facebook or X links" />
        </div>
        <div className="field field-full">
          <span className="field-label">What do you need help with?</span>
          <div className="check-grid cols-2">
            {services.map((s) => (
              <label className="check-item" key={s}>
                <input
                  type="checkbox"
                  checked={selectedServices.includes(s)}
                  onChange={() => toggle(s, selectedServices, setSelectedServices)}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="field">
          <label htmlFor="sq-source">Content source</label>
          <select id="sq-source" className="select" value={form.contentSource} onChange={(e) => update("contentSource", e.target.value)}>
            <option value="">Not sure yet</option>
            <option value="Created by AMAGIFTY">Created by AMAGIFTY</option>
            <option value="Supplied by client">Supplied by client</option>
            <option value="Collaborative">Collaborative</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="sq-workflow">Publishing / approval workflow</label>
          <select id="sq-workflow" className="select" value={form.workflow} onChange={(e) => update("workflow", e.target.value)}>
            <option value="">Not sure yet</option>
            <option value="Direct publishing">Direct publishing</option>
            <option value="Client approval before publishing">Client approval before publishing</option>
            <option value="Hybrid / varies by content">Hybrid / varies by content</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="sq-start">Preferred start (optional)</label>
          <input id="sq-start" className="input" value={form.start} onChange={(e) => update("start", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="sq-budget">Budget range (optional)</label>
          <input id="sq-budget" className="input" value={form.budget} onChange={(e) => update("budget", e.target.value)} />
        </div>
        <div className="field field-full">
          <label htmlFor="sq-goals">Goals / requirements</label>
          <textarea id="sq-goals" className="textarea" value={form.goals} onChange={(e) => update("goals", e.target.value)} />
        </div>
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      {review && (
        <div className="notice" style={{ marginTop: "1.5rem" }}>
          <p className="card-label">Review your enquiry</p>
          <pre className="form-review">{message}</pre>
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-secondary">Review enquiry</button>
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary" onClick={handleWhatsAppClick}>
          Send Enquiry on WhatsApp
        </a>
      </div>
      <p className="form-note">
        Social media management pricing is custom-quoted. Nothing is stored by this website; you review and send the WhatsApp message yourself.
      </p>
    </form>
  );
}

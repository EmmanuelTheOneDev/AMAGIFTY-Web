"use client";

import { useState } from "react";
import { addOns, eventTypes } from "@/lib/content";
import { buildWhatsAppUrl, eventEnquiryMessage } from "@/lib/whatsapp";

export function EventEnquiryForm() {
  const [form, setForm] = useState<Record<string, string>>({
    name: "", phone: "", eventType: "", eventDate: "", days: "", coverageHours: "", location: "",
    packageName: "", scale: "", budget: "", details: "",
  });
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [review, setReview] = useState(false);

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const toggle = (value: string) =>
    setSelectedAddOns((list) => list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);

  const message = eventEnquiryMessage({ ...form, addOns: selectedAddOns.join(", ") });
  const href = buildWhatsAppUrl(message);

  function validate() {
    if (!form.name.trim() || !form.phone.trim() || !form.eventType || !form.eventDate.trim() || !form.location.trim()) {
      setError("Please complete your name, phone/WhatsApp, event type, date, and location.");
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
          <label htmlFor="ev-name">Your name *</label>
          <input id="ev-name" className="input" value={form.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="ev-phone">Phone / WhatsApp *</label>
          <input id="ev-phone" className="input" value={form.phone} onChange={(e) => update("phone", e.target.value)} autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="ev-type">Event type *</label>
          <select id="ev-type" className="select" value={form.eventType} onChange={(e) => update("eventType", e.target.value)}>
            <option value="">Select an event type</option>
            {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="ev-date">Event date *</label>
          <input id="ev-date" className="input" value={form.eventDate} onChange={(e) => update("eventDate", e.target.value)} placeholder="e.g. 12 June 2027" />
        </div>
        <div className="field">
          <label htmlFor="ev-days">Number of event days</label>
          <input id="ev-days" className="input" value={form.days} onChange={(e) => update("days", e.target.value)} placeholder="e.g. 1" inputMode="numeric" />
        </div>
        <div className="field">
          <label htmlFor="ev-hours">Approximate coverage hours</label>
          <input id="ev-hours" className="input" value={form.coverageHours} onChange={(e) => update("coverageHours", e.target.value)} placeholder="e.g. 10am–8pm" />
        </div>
        <div className="field field-full">
          <label htmlFor="ev-location">Event location *</label>
          <input id="ev-location" className="input" value={form.location} onChange={(e) => update("location", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="ev-package">Preferred package</label>
          <select id="ev-package" className="select" value={form.packageName} onChange={(e) => update("packageName", e.target.value)}>
            <option value="">Custom quote / not sure</option>
            <option value="Basics / Highlights - ₦80K">Basics / Highlights - ₦80K</option>
            <option value="Hotel Glam Up - ₦120K">Hotel Glam Up - ₦120K</option>
            <option value="Full Package - ₦200K">Full Package - ₦200K</option>
          </select>
          <span className="field-hint">Package labels are shown as supplied. Other events are custom-quoted.</span>
        </div>
        <div className="field">
          <label htmlFor="ev-scale">Guest count / scale (optional)</label>
          <input id="ev-scale" className="input" value={form.scale} onChange={(e) => update("scale", e.target.value)} />
        </div>
        <div className="field field-full">
          <span className="field-label">Add-ons of interest (optional)</span>
          <div className="check-grid cols-2">
            {addOns.map((a) => (
              <label className="check-item" key={a}>
                <input type="checkbox" checked={selectedAddOns.includes(a)} onChange={() => toggle(a)} />
                <span>{a}</span>
              </label>
            ))}
          </div>
          <span className="field-hint">No prices are calculated. Add-ons are confirmed directly with AMAGIFTY.</span>
        </div>
        <div className="field">
          <label htmlFor="ev-budget">Budget range (optional)</label>
          <input id="ev-budget" className="input" value={form.budget} onChange={(e) => update("budget", e.target.value)} />
        </div>
        <div className="field field-full">
          <label htmlFor="ev-details">Tell us about your event</label>
          <textarea id="ev-details" className="textarea" value={form.details} onChange={(e) => update("details", e.target.value)} />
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
          Continue to WhatsApp
        </a>
      </div>
      <p className="form-note">
        Your details are used only to prepare a WhatsApp message. Nothing is submitted to a server.
        Opening WhatsApp does not confirm a booking. You review and send the message yourself.
      </p>
    </form>
  );
}




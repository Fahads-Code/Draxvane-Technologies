"use client";

import { useState, type FormEvent } from "react";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon arrow-icon-diagonal"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitInquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const company = String(form.get("company") || "");
    const service = String(form.get("service") || "");
    const message = String(form.get("message") || "");
    const website = String(form.get("website") || "");

    if (website) {
      formElement.reset();
      return;
    }

    setIsSubmitting(true);
    setStatusType("sending");
    setStatus("Sending your inquiry...");

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) throw new Error("Email service is not configured. Please email company@draxvane.com.");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New project inquiry: ${service}`,
          from_name: "Draxvane Website",
          replyto: email,
          Name: name,
          Email: email,
          Company: company || "Not provided",
          Service: service,
          "Project details": message,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "Could not send your inquiry.");
      }

      setStatusType("success");
      setStatus("Your inquiry has been sent successfully. We'll get back to you soon.");
      formElement.reset();
    } catch (error) {
      setStatusType("error");
      setStatus(
        error instanceof Error
          ? error.message
          : "Could not send your inquiry. Please try again or email company@draxvane.com.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <form className="contact-form" onSubmit={submitInquiry}>
      <div className="contact-form-heading">
        <span>Tell us about your project</span>
        <p>Required fields are marked with *</p>
      </div>

      <input
        className="contact-honeypot"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="contact-field-grid">
        <label>
          <span>Your name *</span>
          <input name="name" type="text" placeholder="John Smith" required />
        </label>
        <label>
          <span>Email address *</span>
          <input name="email" type="email" placeholder="john@company.com" required />
        </label>
        <label>
          <span>Company</span>
          <input name="company" type="text" placeholder="Your company" />
        </label>
        <label>
          <span>What do you need? *</span>
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Custom software</option>
            <option>Website or e-commerce</option>
            <option>Mobile app</option>
            <option>Game development</option>
            <option>Graphic design or branding</option>
            <option>AI or automation</option>
            <option>AI pictures or videos</option>
            <option>Data entry or digital operations</option>
            <option>Something else</option>
          </select>
        </label>
      </div>

      <label>
        <span>Project details *</span>
        <textarea
          name="message"
          rows={7}
          placeholder="What are you building, improving, or looking to solve?"
          required
        />
      </label>

      <div className="contact-form-footer">
        <p className={`contact-form-status ${statusType}`} role="status" aria-live="polite">
          {status || "We usually reply within 1–2 hours"}
        </p>
        <button className="button button-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send inquiry"} <ArrowIcon />
        </button>
      </div>
    </form>
  );
}

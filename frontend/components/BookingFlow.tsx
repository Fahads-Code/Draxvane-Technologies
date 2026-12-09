"use client";

import { useState } from "react";
import Link from "next/link";
import {
  consultationSlots as slots,
  isoDate,
  prettyDate,
  slotMinutes,
  type BookingNow,
} from "../lib/booking";
import { services } from "../lib/services";

type Step = 1 | 2 | 3 | "done";

type Details = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  notes: string;
  website: string;
};

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function serviceName(slug: string) {
  return services.find((service) => service.slug === slug)?.title ?? slug;
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="arrow-icon" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4m8-4v4" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export default function BookingFlow({
  initialService = "",
  now,
}: {
  initialService?: string;
  now: BookingNow;
}) {
  const today = new Date(
    Number(now.date.slice(0, 4)),
    Number(now.date.slice(5, 7)) - 1,
    Number(now.date.slice(8, 10)),
  );
  const lastDay = new Date(today);
  lastDay.setDate(lastDay.getDate() + 90);

  const [step, setStep] = useState<Step>(1);
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: initialService,
    notes: "",
    website: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const monthStart = new Date(month.getFullYear(), month.getMonth(), 1);
  const leadingBlanks = (monthStart.getDay() + 6) % 7;
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const canGoBack = monthStart > new Date(today.getFullYear(), today.getMonth(), 1);
  const canGoForward = monthStart < new Date(lastDay.getFullYear(), lastDay.getMonth(), 1);
  const sameDay = date === now.date;

  const update = (field: keyof Details, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));
  };

  const continueToDetails = () => {
    if (!date || !time) {
      setError("Please choose a date and a time to continue.");
      return;
    }
    setError("");
    setStep(2);
  };

  const continueToReview = () => {
    if (!details.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) {
      setError("Please enter your name and a valid email address.");
      return;
    }
    if (details.phone.replace(/\D/g, "").length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!details.service) {
      setError("Please choose the service you want to discuss.");
      return;
    }
    setError("");
    setStep(3);
  };

  const confirmBooking = async () => {
    if (!date || !time) {
      setStep(1);
      return;
    }
    setSubmitting(true);
    setError("");

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) throw new Error("Email service is not configured. Please email company@draxvane.com.");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New consultation request: ${serviceName(details.service)} - ${prettyDate(date)}, ${time}`,
          from_name: "Draxvane Website",
          replyto: details.email,
          "Request type": "Consultation booking",
          Name: details.name,
          Email: details.email,
          "Phone / WhatsApp": details.phone,
          Company: details.company || "Not provided",
          Service: serviceName(details.service),
          Date: prettyDate(date),
          Time: `${time} (Pakistan time, GMT+5)`,
          Notes: details.notes || "Not provided",
        }),
      });
      const result = await response.json();
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "We could not save your request.");
      }
      setStep("done");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We could not save your request. Please try again or email company@draxvane.com.",
      );
    } finally {
      setSubmitting(false);
    }
  };
  const stepLabels: { id: 1 | 2 | 3; label: string }[] = [
    { id: 1, label: "Date & time" },
    { id: 2, label: "Your details" },
    { id: 3, label: "Confirm" },
  ];
  const currentStep: number = step === "done" ? 3 : step;

  return (
    <div className="booking-layout">
      <div className="booking-main">
        <div className="booking-steps" aria-label="Booking progress">
          {stepLabels.map((item, index) => (
            <div
              className={`booking-step${currentStep === item.id ? " is-active" : ""}${currentStep > item.id ? " is-done" : ""}`}
              key={item.id}
            >
              <span className="booking-step-dot">{currentStep > item.id ? <CheckIcon /> : `0${index + 1}`}</span>
              <span className="booking-step-label">{item.label}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <section className="booking-panel" aria-labelledby="booking-slot-title">
            <div className="booking-panel-head">
              <span className="booking-panel-kicker">Step one</span>
              <h2 id="booking-slot-title">Choose a date and time</h2>
              <p>A free 20-minute call to talk through what you need.</p>
            </div>

            <div className="booking-schedule">
              <div className="booking-calendar">
                <div className="booking-calendar-head">
                  <button
                    className="booking-nav"
                    type="button"
                    aria-label="Previous month"
                    disabled={!canGoBack}
                    onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                  >
                    &#8249;
                  </button>
                  <strong>
                    {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </strong>
                  <button
                    className="booking-nav"
                    type="button"
                    aria-label="Next month"
                    disabled={!canGoForward}
                    onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
                  >
                    &#8250;
                  </button>
                </div>
  
                <div className="booking-weekdays" aria-hidden="true">
                  {weekdays.map((day) => <span key={day}>{day}</span>)}
                </div>
  
                <div className="booking-days">
                  {Array.from({ length: leadingBlanks }, (_, index) => (
                    <span className="booking-day is-empty" key={`empty-${index}`} />
                  ))}
                  {Array.from({ length: daysInMonth }, (_, index) => {
                    const day = index + 1;
                    const value = isoDate(month.getFullYear(), month.getMonth(), day);
                    const weekday = new Date(month.getFullYear(), month.getMonth(), day).getDay();
                    const disabled =
                      value < now.date ||
                      value > isoDate(lastDay.getFullYear(), lastDay.getMonth(), lastDay.getDate()) ||
                      weekday === 0;
                    return (
                      <button
                        className={`booking-day${date === value ? " is-selected" : ""}${value === now.date ? " is-today" : ""}`}
                        type="button"
                        key={value}
                        disabled={disabled}
                        aria-pressed={date === value}
                        aria-label={prettyDate(value)}
                        onClick={() => {
                          setDate(value);
                          setTime(null);
                          setError("");
                        }}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>
  
              <div className="booking-slots">
                <div className="booking-slots-head">
                  <ClockIcon />
                  <span>Available times</span>
                  <small>Pakistan time (GMT+5)</small>
                </div>
                {date ? (
                  <div className="booking-slot-grid" role="group" aria-label="Available times">
                    {slots.map((slot) => {
                      const unavailable = sameDay && slotMinutes(slot) <= now.minutes + 30;
                      return (
                        <button
                          className={`booking-slot${time === slot ? " is-selected" : ""}`}
                          type="button"
                          key={slot}
                          disabled={unavailable}
                          aria-pressed={time === slot}
                          onClick={() => {
                            setTime(slot);
                            setError("");
                          }}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="booking-hint">Select a date above to see available times.</p>
                )}
                {date && slots.every((slot) => sameDay && slotMinutes(slot) <= now.minutes + 30) && (
                  <p className="booking-hint">No times left today. Please pick another date.</p>
                )}
              </div>
            </div>

            {error && <p className="booking-error" role="alert">{error}</p>}
            <div className="booking-actions">
              <button className="button button-primary" type="button" onClick={continueToDetails}>
                Continue <ArrowIcon />
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="booking-panel" aria-labelledby="booking-details-title">
            <div className="booking-panel-head">
              <span className="booking-panel-kicker">Step two</span>
              <h2 id="booking-details-title">Tell us a little about you</h2>
              <p>So we can come prepared for your call.</p>
            </div>

            <div className="booking-fields">
              <label>
                <span>Your name *</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="John Smith"
                  value={details.name}
                  onChange={(event) => update("name", event.target.value)}
                />
              </label>
              <label>
                <span>Email address *</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="john@company.com"
                  value={details.email}
                  onChange={(event) => update("email", event.target.value)}
                />
              </label>
              <label>
                <span>Phone / WhatsApp *</span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+92 300 1234567"
                  value={details.phone}
                  onChange={(event) => update("phone", event.target.value)}
                />
              </label>
              <label>
                <span>Company</span>
                <input
                  type="text"
                  name="company"
                  autoComplete="organization"
                  placeholder="Your company (optional)"
                  value={details.company}
                  onChange={(event) => update("company", event.target.value)}
                />
              </label>
              <label className="booking-field-full">
                <span>What would you like to discuss? *</span>
                <select
                  name="service"
                  value={details.service}
                  onChange={(event) => update("service", event.target.value)}
                >
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => (
                    <option value={service.slug} key={service.slug}>{service.title}</option>
                  ))}
                  <option value="something-else">Something else</option>
                </select>
              </label>
              <label className="booking-field-full">
                <span>Anything else we should know?</span>
                <textarea
                  name="notes"
                  rows={4}
                  placeholder="A few words about your project (optional)"
                  value={details.notes}
                  onChange={(event) => update("notes", event.target.value)}
                />
              </label>
              <input
                className="booking-honeypot"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={details.website}
                onChange={(event) => update("website", event.target.value)}
              />
            </div>

            {error && <p className="booking-error" role="alert">{error}</p>}
            <div className="booking-actions">
              <button className="button booking-back" type="button" onClick={() => { setError(""); setStep(1); }}>
                Back
              </button>
              <button className="button button-primary" type="button" onClick={continueToReview}>
                Review booking <ArrowIcon />
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="booking-panel" aria-labelledby="booking-review-title">
            <div className="booking-panel-head">
              <span className="booking-panel-kicker">Final step</span>
              <h2 id="booking-review-title">Review and confirm</h2>
              <p>Check the details below before sending your request.</p>
            </div>

            <div className="booking-review">
              <div>
                <span>Date</span>
                <strong>{prettyDate(date)}</strong>
              </div>
              <div>
                <span>Time</span>
                <strong>{time} · Pakistan time (GMT+5)</strong>
              </div>
              <div>
                <span>Service</span>
                <strong>{serviceName(details.service)}</strong>
              </div>
              <div>
                <span>Contact</span>
                <strong>{details.name}</strong>
                <small>{details.email}</small>
                <small>{details.phone}</small>
              </div>
              {details.company && (
                <div>
                  <span>Company</span>
                  <strong>{details.company}</strong>
                </div>
              )}
              {details.notes && (
                <div>
                  <span>Notes</span>
                  <strong>{details.notes}</strong>
                </div>
              )}
            </div>

            {error && <p className="booking-error" role="alert">{error}</p>}
            <div className="booking-actions">
              <button className="button booking-back" type="button" disabled={submitting} onClick={() => { setError(""); setStep(2); }}>
                Back
              </button>
              <button className="button button-primary" type="button" disabled={submitting} onClick={confirmBooking}>
                {submitting ? "Sending..." : "Confirm my booking"} <ArrowIcon />
              </button>
            </div>
          </section>
        )}

        {step === "done" && (
          <section className="booking-panel booking-success" aria-labelledby="booking-done-title">
            <span className="booking-success-icon"><CheckIcon /></span>
            <h2 id="booking-done-title">Your request is in.</h2>
            <p>
              Thanks, {details.name.split(" ")[0]}. We have received your request for{" "}
              <strong>{prettyDate(date)}</strong> at <strong>{time}</strong>. Our team will
              email you at <strong>{details.email}</strong> to confirm the call.
            </p>
            <div className="booking-success-actions">
              <Link className="button button-primary" href="/">
                Back to home <ArrowIcon />
              </Link>
              <Link className="text-link" href="/contact">
                Need to change something? <ArrowIcon />
              </Link>
            </div>
          </section>
        )}
      </div>

      <aside className="booking-summary" aria-label="Your consultation summary">
        <span className="booking-summary-icon"><CalendarIcon /></span>
        <h3>Your free consultation</h3>
        <p>A focused 20-minute call. No obligation, just clear next steps.</p>
        <dl>
          <div>
            <dt>Date</dt>
            <dd>{prettyDate(date)}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{time ?? "Not selected"}</dd>
          </div>
          <div>
            <dt>Timezone</dt>
            <dd>Pakistan (GMT+5)</dd>
          </div>
          <div>
            <dt>Service</dt>
            <dd>{details.service ? serviceName(details.service) : "Not selected"}</dd>
          </div>
        </dl>
        <div className="booking-summary-note">
          <CheckIcon />
          <span>We will confirm your slot by email before the call.</span>
        </div>
      </aside>
    </div>
  );
}

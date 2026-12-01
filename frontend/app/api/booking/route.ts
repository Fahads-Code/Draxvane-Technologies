import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { consultationSlots, karachiNow, prettyDate, slotMinutes } from "../../../lib/booking";
import { services } from "../../../lib/services";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const serviceSlug = String(body.service || "").trim();
    const notes = String(body.notes || "").trim();
    const date = String(body.date || "").trim();
    const time = String(body.time || "").trim();
    const website = String(body.website || "").trim();

    if (website) return NextResponse.json({ success: true });

    if (!name || !phone || !serviceSlug || !date || !time) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 },
      );
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(`${date}T12:00:00`).getTime())) {
      return NextResponse.json({ error: "Please choose a valid date." }, { status: 400 });
    }

    const now = karachiNow();
    const lastDay = new Date(
      Number(now.date.slice(0, 4)),
      Number(now.date.slice(5, 7)) - 1,
      Number(now.date.slice(8, 10)),
    );
    lastDay.setDate(lastDay.getDate() + 90);

    const chosen = new Date(`${date}T12:00:00`);
    if (
      date < now.date ||
      chosen > lastDay ||
      chosen.getDay() === 0 ||
      !consultationSlots.some((slot) => slot === time)
    ) {
      return NextResponse.json(
        { error: "That time is no longer available. Please choose another slot." },
        { status: 400 },
      );
    }

    if (date === now.date && slotMinutes(time) <= now.minutes + 30) {
      return NextResponse.json(
        { error: "That time has already passed. Please choose another slot." },
        { status: 400 },
      );
    }

    const service =
      services.find((item) => item.slug === serviceSlug)?.title ??
      (serviceSlug === "something-else" ? "Something else" : serviceSlug);
    const readableDate = prettyDate(date);

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER;
    const password = process.env.SMTP_PASS;

    if (!host || !user || !password) {
      return NextResponse.json(
        { error: "Email service is not configured. Please email hello@draxvane.com." },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass: password },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"Draxvane Website" <${user}>`,
      to: process.env.SMTP_TO || "company@draxvane.com",
      replyTo: email,
      subject: `New consultation request: ${service} — ${readableDate}, ${time}`,
      text: [
        "New consultation request",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone}`,
        `Company: ${company || "Not provided"}`,
        `Service: ${service}`,
        `Date: ${readableDate}`,
        `Time: ${time} (Pakistan time, GMT+5)`,
        "",
        "Notes:",
        notes || "Not provided",
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:680px;color:#1c2430">
          <h2 style="margin-bottom:20px">New consultation request</h2>
          <p><strong>Date &amp; time:</strong> ${escapeHtml(readableDate)} at ${escapeHtml(time)} (Pakistan time)</p>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Company:</strong> ${escapeHtml(company || "Not provided")}</p>
          <p><strong>Service:</strong> ${escapeHtml(service)}</p>
          <hr style="border:0;border-top:1px solid #ddd;margin:24px 0">
          <p><strong>Notes:</strong></p>
          <p style="white-space:pre-wrap">${escapeHtml(notes || "Not provided")}</p>
        </div>
      `,
    });

    /* The visitor's copy is best-effort: a delivery failure here must not turn
       an already captured booking into an error. */
    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"Draxvane Website" <${user}>`,
        to: email,
        subject: "We received your consultation request — Draxvane Technologies",
        text: [
          `Hi ${name.split(" ")[0]},`,
          "",
          "Thanks for booking a free consultation with Draxvane Technologies.",
          `Requested slot: ${readableDate} at ${time} (Pakistan time, GMT+5).`,
          "Our team will email you shortly to confirm the call.",
          "",
          "If you need to change anything, reply to this email or message us on WhatsApp.",
        ].join("\n"),
      });
    } catch (confirmationError) {
      console.error("Booking confirmation email failed:", confirmationError);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking request failed:", error);
    return NextResponse.json(
      { error: "We could not save your request. Please try again or email hello@draxvane.com." },
      { status: 500 },
    );
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character];
  });
}

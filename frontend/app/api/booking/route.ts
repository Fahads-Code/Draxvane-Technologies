import { NextResponse } from "next/server";
import { consultationSlots, karachiNow, prettyDate, slotMinutes } from "../../../lib/booking";
import { sendToCompany } from "../../../lib/mailer";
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

    await sendToCompany({
      subject: `New consultation request: ${service} - ${readableDate}, ${time}`,
      replyTo: email,
      fields: {
        "Request type": "Consultation booking",
        Name: name,
        Email: email,
        "Phone / WhatsApp": phone,
        Company: company || "Not provided",
        Service: service,
        Date: readableDate,
        Time: `${time} (Pakistan time, GMT+5)`,
        Notes: notes || "Not provided",
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking request failed:", error);
    return NextResponse.json(
      { error: "We could not save your request. Please try again or email company@draxvane.com." },
      { status: 500 },
    );
  }
}

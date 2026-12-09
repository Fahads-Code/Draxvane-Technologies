import { NextResponse } from "next/server";
import { sendToCompany } from "../../../lib/mailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const company = String(body.company || "").trim();
    const service = String(body.service || "").trim();
    const message = String(body.message || "").trim();
    const website = String(body.website || "").trim();

    if (website) {
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !service || !message) {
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

    await sendToCompany({
      subject: `New project inquiry: ${service}`,
      replyTo: email,
      fields: {
        Name: name,
        Email: email,
        Company: company || "Not provided",
        Service: service,
        "Project details": message,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact inquiry failed:", error);
    return NextResponse.json(
      { error: "We could not send your inquiry. Please try again or email company@draxvane.com." },
      { status: 500 },
    );
  }
}

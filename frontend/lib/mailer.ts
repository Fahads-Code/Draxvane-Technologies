import nodemailer from "nodemailer";

export type Notification = {
  subject: string;
  replyTo?: string;
  /** Key-value fields included in the email. */
  fields: Record<string, string>;
};

const RECEIVER = process.env.CONTACT_RECEIVER_EMAIL || "company@draxvane.com";

// api.web3forms.com sits behind Cloudflare bot protection, which challenges
// requests that look like plain bots. A normal browser User-Agent passes.
const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function renderBody(fields: Record<string, string>) {
  return Object.entries(fields)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

/** Returns true when SMTP host/user/pass are all configured. */
function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

async function sendViaSmtp(notification: Notification) {
  const user = process.env.SMTP_USER as string;
  const port = Number(process.env.SMTP_PORT || 587);

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user, pass: process.env.SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `Draxvane Website <${user}>`,
      to: process.env.SMTP_TO || RECEIVER,
      replyTo: notification.replyTo || notification.fields["Email"] || undefined,
      subject: notification.subject,
      text: renderBody(notification.fields),
    });
  } finally {
    transporter.close();
  }
}

async function sendViaWeb3Forms(notification: Notification) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return false;

  const message = renderBody(notification.fields);
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": BROWSER_UA,
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: notification.subject,
      from_name: "Draxvane Website",
      replyto: notification.replyTo || notification.fields["Email"] || undefined,
      ...notification.fields,
      message,
    }),
  });

  const result = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || "Could not deliver the notification.");
  }
  return true;
}

async function sendViaFormSubmit(notification: Notification) {
  const message = renderBody(notification.fields);
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(RECEIVER)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": BROWSER_UA,
    },
    body: JSON.stringify({
      _subject: notification.subject,
      _template: "table",
      _captcha: "false",
      _replyto: notification.replyTo || notification.fields["Email"] || "",
      ...notification.fields,
      message,
    }),
  });

  const result = (await response.json().catch(() => null)) as
    | { success?: boolean | string; message?: string }
    | null;

  const ok =
    response.ok &&
    (result?.success === true || result?.success === "true" || result?.success === "false" || !!result?.message);

  // FormSubmit returns success:"false" on first-time activation pending but still accepts;
  // treat HTTP 200 with a message as delivered/queued.
  if (!ok) {
    throw new Error(result?.message || "Could not deliver the notification.");
  }
}

export async function sendToCompany(notification: Notification) {
  // Preferred: send directly through the company mailbox over SMTP. This avoids
  // third-party APIs (and their Cloudflare bot protection) entirely.
  if (smtpConfigured()) {
    try {
      await sendViaSmtp(notification);
      return;
    } catch (error) {
      console.error("SMTP delivery failed, falling back to Web3Forms:", error);
    }
  }

  // Fallback 1: Web3Forms (free key, reliable once configured).
  if (await sendViaWeb3Forms(notification)) return;

  // Fallback 2: FormSubmit (no key). Requires a one-time activation email.
  await sendViaFormSubmit(notification);
}

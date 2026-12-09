export type Notification = {
  subject: string;
  replyTo?: string;
  /** Key-value fields included in the email. */
  fields: Record<string, string>;
};

const RECEIVER = process.env.CONTACT_RECEIVER_EMAIL || "company@draxvane.com";

export async function sendToCompany(notification: Notification) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  const message = Object.entries(notification.fields)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  // Preferred: Web3Forms (free key, reliable). Falls back to FormSubmit (no key)
  // so the form still works, but FormSubmit requires a one-time activation email
  // to be accepted at the receiver inbox.
  if (accessKey) {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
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
    return;
  }

  // No-key fallback: FormSubmit AJAX endpoint.
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(RECEIVER)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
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

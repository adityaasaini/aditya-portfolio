interface SendContactEmailParams {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendBrevoNotificationEmail({
  name,
  email,
  subject,
  message,
}: SendContactEmailParams): Promise<void> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    return;
  }

  const senderEmail = process.env.BREVO_SENDER_EMAIL || "neuralsoft.ai@gmail.com";
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || "aadityaa0006@gmail.com";

  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #00b894; border-radius: 10px;">
      <h2 style="color: #00b894;">New Portfolio Message</h2>
      <p><strong>Sender Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Sender Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border-color: #eee;" />
      <p style="white-space: pre-wrap; color: #333;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: { name: "Portfolio System", email: senderEmail },
        to: [{ email: adminEmail, name: "Aditya Admin" }],
        replyTo: { email, name },
        subject: `Inquiry: ${subject}`,
        htmlContent,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Brevo email notification failed:", response.status, errorText);
    }
  } catch (error) {
    console.error("Brevo email trigger failed:", error);
  }
}

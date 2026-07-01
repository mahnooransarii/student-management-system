import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmail(
  toEmail: string,
  studentName: string,
  token: string
) {
  // Yeh URL student ke email mein jayega - click karne pe verify hoga
  const verifyUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/verify?token=${token}`;

  const { data, error } = await resend.emails.send({
    from: "onboarding@resend.dev", // Resend ka free testing address
    to: toEmail,
    subject: "Verify your email",
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2>Hi ${studentName},</h2>
        <p>You have been added to the Student Management System. Please verify your email by clicking the button below:</p>
        <a href="${verifyUrl}" style="display: inline-block; background: #0d9488; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; margin: 16px 0;">
          Verify Email
        </a>
        <p style="color: #64748b; font-size: 13px;">If the button doesn't work, copy this link into your browser: ${verifyUrl}</p>
      </div>
    `,
  });

  if (error) {
    console.error("Email error:", error);
    throw error;
  }

  return data;
}
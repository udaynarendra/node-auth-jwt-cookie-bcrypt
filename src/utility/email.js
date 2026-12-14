import dotenv from 'dotenv';
dotenv.config();
import { Resend } from 'resend';
const resend = new Resend(process.env.APP_PASSWORD);

export const emailService = async (email, token) => {
    const verificationUrl =
        `${process.env.BACKEND_URL}/api/auth/verify-email?token=${encodeURIComponent(token)}`
    const { data, error } = await resend.emails.send({
        from: process.env.USER_EMAIL,
        to: [email],
        subject: 'verify your email',
        html: `
        <h2>Email Verification</h2>
        <p>Click the button below to verify your account</p>
        <a href=${verificationUrl}>Verify Email</a>
        <p>This link will be expire in 24 hours</p>
        `
    })
     if (error) {
    console.error("Resend email error:", error);
    throw new Error("Failed to send email");
  }

  return data;
}
;

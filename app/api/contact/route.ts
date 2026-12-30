import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: unknown;
      email?: unknown;
      message?: unknown;
      website?: unknown;
    };

    // Honeypot field: silently accept spam bots without sending mail
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email and message." },
        { status: 400 },
      );
    }

    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (name.length > 120 || email.length > 160 || message.length > 5000) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 },
      );
    }

    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replaceAll(" ", "");
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser;

    if (!gmailUser || !gmailAppPassword || !toEmail) {
      console.error(
        "Missing GMAIL_USER or GMAIL_APP_PASSWORD environment variables.",
      );
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please email me directly.",
        },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    // 1. Send full inquiry details to you
    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #161616; max-width: 600px;">
          <h2 style="margin: 0 0 16px; border-bottom: 1px solid #e5e5e5; padding-bottom: 8px;">
            New Portfolio Inquiry
          </h2>
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          <div style="background: #f6f6f6; padding: 16px; border-radius: 4px;">
            ${safeMessage}
          </div>
        </div>
      `,
    });

    // 2. Send thank-you confirmation email to the user
    try {
      await transporter.sendMail({
        from: `"Abhay Sharma" <${gmailUser}>`,
        to: email,
        replyTo: toEmail,
        subject: "Thanks for reaching out — Abhay Sharma",
        text: `Hi ${name},\n\nThank you for getting in touch! I've received your message and will get back to you soon.\n\nYour message:\n${message}\n\nBest regards,\nAbhay Sharma\nFrontend Developer · Noida, India`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.65; background: #0c0b0b; color: #f6f1e8; max-width: 600px; margin: 0 auto; padding: 36px 28px; border: 1px solid #2b2927;">
            <p style="margin: 0 0 10px; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #ff5849;">
              Confirmation
            </p>
            <h2 style="margin: 0 0 18px; font-family: Georgia, serif; font-size: 28px; font-weight: 500; color: #f6f1e8;">
              Thank you for reaching out, ${safeName}.
            </h2>
            <p style="margin: 0 0 16px; color: #b6b3ac; font-size: 15px;">
              I’ve received your message and will get back to you as soon as possible.
            </p>
            <div style="margin: 22px 0; padding: 16px 18px; border-left: 2px solid #ff5849; background: #151414; color: #f6f1e8; font-size: 14px;">
              <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #b6b3ac;">
                Copy of your message
              </p>
              ${safeMessage}
            </div>
            <p style="margin: 24px 0 0; color: #f6f1e8; font-size: 14px;">
              Best regards,<br />
              <strong>Abhay Sharma</strong><br />
              <span style="color: #b6b3ac;">Frontend Developer · Noida, India</span>
            </p>
          </div>
        `,
      });
    } catch (replyErr) {
      console.error("Auto-reply email failed:", replyErr);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Could not send message right now. Please try again later." },
      { status: 500 },
    );
  }
}

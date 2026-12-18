import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, companyName, website, message } = body;

    if (!fullName || !email || !companyName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const db = sql();
    const rows = await db`
      INSERT INTO "Inquiry" ("fullName", "email", "companyName", "website", "message")
      VALUES (${fullName}, ${email}, ${companyName}, ${website || null}, ${message || null})
      RETURNING "id"`;
    const inquiry = { id: rows[0].id as string };

    // Send notification email to admin
    if (process.env.RESEND_API_KEY && process.env.ADMIN_EMAIL) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Nubecca <contact@nubecca.com>",
        to: process.env.ADMIN_EMAIL,
        subject: `New Inquiry from ${companyName}`,
        html: `
          <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #2c2c2c;">
            <h2 style="font-weight: 300; border-bottom: 1px solid #e8c8b8; padding-bottom: 1rem;">New Partner Inquiry</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 0.5rem 0; color: #8a7d74; width: 140px;">Name</td><td>${fullName}</td></tr>
              <tr><td style="padding: 0.5rem 0; color: #8a7d74;">Email</td><td>${email}</td></tr>
              <tr><td style="padding: 0.5rem 0; color: #8a7d74;">Company</td><td>${companyName}</td></tr>
              <tr><td style="padding: 0.5rem 0; color: #8a7d74;">Website</td><td>${website || "—"}</td></tr>
              <tr><td style="padding: 0.5rem 0; color: #8a7d74; vertical-align: top;">Message</td><td>${message || "—"}</td></tr>
            </table>
          </div>
        `,
      });

      // Send confirmation to inquirer
      await resend.emails.send({
        from: "Nubecca <contact@nubecca.com>",
        to: email,
        subject: "We received your inquiry — Nubecca Medical",
        html: `
          <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #2c2c2c;">
            <h2 style="font-weight: 300;">Thank you, ${fullName}.</h2>
            <p style="color: #8a7d74; line-height: 1.8;">We've received your inquiry from ${companyName} and will be in touch within 2 business days.</p>
            <p style="color: #8a7d74; line-height: 1.8;">In the meantime, feel free to reach us at <a href="mailto:contact@nubecca.com" style="color: #2c2c2c;">contact@nubecca.com</a>.</p>
            <p style="margin-top: 2rem; font-size: 0.85rem; color: #9cad9c; letter-spacing: 0.1em;">NUBECCA MEDICAL CARE</p>
          </div>
        `,
      });
    }

    return NextResponse.json({ success: true, id: inquiry.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

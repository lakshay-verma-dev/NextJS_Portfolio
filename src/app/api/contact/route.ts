import { NextRequest, NextResponse } from "next/server";
import { resend } from "@/lib/resend";
import { validateContactForm, escapeHtml } from "@/lib/validations/contact";

// In-memory sliding window rate-limiter for basic abuse prevention.
// NOTE FOR SERVERLESS DEPLOYMENTS (Vercel):
// In-memory state is maintained per serverless container instance. For strict, globally
// distributed rate-limiting across ephemeral lambdas, integrate Upstash Redis (@upstash/ratelimit).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5; // Max 5 submissions per 10 mins per IP

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitRecord>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  // Clean expired record
  if (!record || now > record.resetAt) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  record.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    // 1. Client IP detection for rate-limiting
    const forwardedFor = req.headers.get("x-forwarded-for");
    const realIp = req.headers.get("x-real-ip");
    const clientIp = (forwardedFor ? forwardedFor.split(",")[0].trim() : null) || realIp || "127.0.0.1";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many messages sent from your network. Please wait a few minutes before trying again.",
        },
        { status: 429, headers: { "Retry-After": "600" } }
      );
    }

    // 2. Parse request body
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Malformed JSON request body.",
        },
        { status: 400 }
      );
    }

    // 3. Server-side validation & sanitization
    const validation = validateContactForm(body);

    // Honeypot check: If bot filled the hidden honeypot field, quietly respond with 200 without sending
    if (validation.errors.honeypot) {
      console.warn(`[Security] Honeypot triggered by IP: ${clientIp}`);
      return NextResponse.json({
        success: true,
        message: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      });
    }

    if (!validation.isValid || !validation.sanitizedData) {
      return NextResponse.json(
        {
          success: false,
          errors: validation.errors,
          message: Object.values(validation.errors)[0] || "Invalid submission parameters.",
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = validation.sanitizedData;

    // 4. Verify Resend environment configuration
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_EMAIL?.trim() || "lakshayverma544@gmail.com";

    if (!apiKey) {
      console.error("[Resend Error] Missing RESEND_API_KEY in environment variables.");
      return NextResponse.json(
        {
          success: false,
          message: "The mail service is currently unavailable. Please email directly to lakshayverma544@gmail.com.",
        },
        { status: 500 }
      );
    }

    // 5. Construct Clean, Professional HTML & Plaintext Email
    const submissionDate = new Date();
    const formattedDateIST = submissionDate.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "medium",
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Portfolio Inquiry</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b; background-color: #f8fafc; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); }
    .header { background: #111510; border-bottom: 2px solid #455230; padding: 24px; text-align: left; }
    .header h2 { margin: 0; color: #F1F2EC; font-size: 20px; font-weight: 600; letter-spacing: -0.02em; }
    .header p { margin: 4px 0 0; color: #9BA685; font-size: 13px; font-family: monospace; }
    .body-content { padding: 28px 24px; }
    .meta-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 24px; }
    .meta-row { display: flex; margin-bottom: 8px; font-size: 13px; }
    .meta-row:last-child { margin-bottom: 0; }
    .meta-label { width: 90px; color: #64748b; font-weight: 500; }
    .meta-value { color: #0f172a; font-weight: 600; word-break: break-word; }
    .message-title { font-size: 13px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px; }
    .message-box { background: #ffffff; border-left: 3px solid #637545; padding: 16px 18px; border-radius: 0 8px 8px 0; background: #fdfdfc; border: 1px solid #e2e8f0; border-left-width: 3px; font-size: 14px; color: #1e293b; line-height: 1.7; word-break: break-word; }
    .reply-btn { display: inline-block; background: #637545; color: #ffffff !important; text-decoration: none; font-size: 13px; font-weight: 600; padding: 10px 20px; border-radius: 6px; margin-top: 24px; }
    .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 16px 24px; font-size: 12px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>📬 New Portfolio Inquiry</h2>
      <p>Lakshay Verma Developer Portfolio</p>
    </div>
    <div class="body-content">
      <div class="meta-box">
        <div class="meta-row"><span class="meta-label">From:</span><span class="meta-value">${safeName}</span></div>
        <div class="meta-row"><span class="meta-label">Email:</span><span class="meta-value"><a href="mailto:${safeEmail}" style="color: #637545; text-decoration: none;">${safeEmail}</a></span></div>
        <div class="meta-row"><span class="meta-label">Subject:</span><span class="meta-value">${safeSubject}</span></div>
        <div class="meta-row"><span class="meta-label">Date (IST):</span><span class="meta-value">${formattedDateIST}</span></div>
      </div>

      <div class="message-title">Message Details</div>
      <div class="message-box">
        ${safeMessage}
      </div>

      <a href="mailto:${safeEmail}?subject=Re: ${encodeURIComponent(subject)}" class="reply-btn">Direct Reply to ${safeName}</a>
    </div>
    <div class="footer">
      This inquiry was submitted through the portfolio contact form on lakshayverma.in
    </div>
  </div>
</body>
</html>
    `.trim();

    const textContent = `
New Portfolio Inquiry from ${name}
===========================================

From: ${name}
Email: ${email}
Subject: ${subject}
Date: ${formattedDateIST}

Message:
-------------------------------------------
${message}
-------------------------------------------

Direct Reply: mailto:${email}?subject=Re:${encodeURIComponent(subject)}
    `.trim();

    // 6. Send email through Resend SDK
    let fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

    let { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Portfolio Inquiry: ${subject}`,
      html: htmlContent,
      text: textContent,
    });

    // If custom domain is not yet verified on Resend dashboard, gracefully fallback
    // to onboarding@resend.dev so the client inquiry is never dropped
    if (error && error.message?.toLowerCase().includes("not verified")) {
      console.warn(
        `[Resend Notice] Sender '${fromEmail}' is not yet verified on https://resend.com/domains. Falling back to onboarding@resend.dev to ensure delivery.`
      );
      fromEmail = "Portfolio Contact <onboarding@resend.dev>";
      const retryResult = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: `New Portfolio Inquiry: ${subject}`,
        html: htmlContent,
        text: textContent,
      });
      data = retryResult.data;
      error = retryResult.error;
    }

    if (error) {
      console.error("[Resend API Error]:", {
        message: error.message,
        name: error.name,
      });

      return NextResponse.json(
        {
          success: false,
          message: "Unable to send your message right now. Please try again later.",
        },
        { status: 500 }
      );
    }

    console.log(`[Resend Success] Email sent successfully. Message ID: ${data?.id}`);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
        id: data?.id,
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Unknown error";
    console.error("[Contact API Unhandled Exception]:", errorMsg);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to send your message right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

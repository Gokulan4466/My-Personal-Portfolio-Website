import nodemailer from 'nodemailer';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactEnv {
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  RESEND_API_KEY?: string;
  SMTP_HOST?: string;
  SMTP_PORT?: string;
  SMTP_SECURE?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
}

export interface ContactResult {
  status: number;
  body: {
    ok: boolean;
    message?: string;
    error?: string;
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function validateContactBody(raw: unknown): {
  valid: boolean;
  data?: ContactPayload;
  error?: string;
} {
  if (!raw || typeof raw !== 'object') {
    return { valid: false, error: 'Invalid JSON request body.' };
  }

  const record = raw as Record<string, unknown>;
  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const email = typeof record.email === 'string' ? record.email.trim() : '';
  const subject = typeof record.subject === 'string' ? record.subject.trim() : '';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return { valid: false, error: 'Name must be between 2 and 120 characters.' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { valid: false, error: 'Please provide a valid email address.' };
  }
  if (subject.length < 3 || subject.length > 180) {
    return { valid: false, error: 'Subject must be between 3 and 180 characters.' };
  }
  if (message.length < 10 || message.length > 5000) {
    return { valid: false, error: 'Message must be between 10 and 5000 characters.' };
  }

  return {
    valid: true,
    data: { name, email, subject, message },
  };
}

function buildEmailHtml(data: ContactPayload): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <hr style="margin: 16px 0; border: 0; border-top: 1px solid #cbd5e1;" />
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `;
}

export function isContactDeliveryConfigured(env: ContactEnv): boolean {
  const hasResend = Boolean(env.RESEND_API_KEY?.trim());
  const hasSmtp = Boolean(
    env.SMTP_HOST?.trim() && env.SMTP_USER?.trim() && env.SMTP_PASS?.trim(),
  );
  return hasResend || hasSmtp;
}

export async function handleContactSubmission(
  rawBody: unknown,
  env: ContactEnv,
): Promise<ContactResult> {
  const validation = validateContactBody(rawBody);
  if (!validation.valid || !validation.data) {
    return {
      status: 400,
      body: { ok: false, error: validation.error ?? 'Validation failed.' },
    };
  }

  const data = validation.data;
  const toEmail = env.CONTACT_TO_EMAIL?.trim() || 'gokulanv200610@gmail.com';
  const emailSubject = `[Portfolio Contact] ${data.subject}`;
  const textBody = `New message from Gokulan V Portfolio\n\nName: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`;
  const htmlBody = buildEmailHtml(data);

  // 1. Prefer Resend REST API if RESEND_API_KEY is configured
  if (env.RESEND_API_KEY?.trim()) {
    const fromAddress =
      env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

    try {
      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [toEmail],
          reply_to: data.email,
          subject: emailSubject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!resendResponse.ok) {
        const errPayload = (await resendResponse.json().catch(() => ({}))) as {
          message?: string;
        };
        return {
          status: 502,
          body: {
            ok: false,
            error:
              errPayload.message ??
              'Email provider rejected the delivery request. Check RESEND_API_KEY and sender domain.',
          },
        };
      }

      return {
        status: 200,
        body: {
          ok: true,
          message: 'Message delivered successfully. Thank you for connecting!',
        },
      };
    } catch {
      return {
        status: 502,
        body: {
          ok: false,
          error: 'Failed to reach email delivery service. Please try again shortly.',
        },
      };
    }
  }

  // 2. Fallback to SMTP via Nodemailer if SMTP credentials are configured
  if (env.SMTP_HOST?.trim() && env.SMTP_USER?.trim() && env.SMTP_PASS?.trim()) {
    const port = Number(env.SMTP_PORT || 465);
    const secure = env.SMTP_SECURE ? env.SMTP_SECURE === 'true' : port === 465;

    try {
      const transporter = nodemailer.createTransport({
        host: env.SMTP_HOST.trim(),
        port,
        secure,
        auth: {
          user: env.SMTP_USER.trim(),
          pass: env.SMTP_PASS.trim(),
        },
      });

      await transporter.sendMail({
        from: env.CONTACT_FROM_EMAIL?.trim() || env.SMTP_USER.trim(),
        to: toEmail,
        replyTo: data.email,
        subject: emailSubject,
        text: textBody,
        html: htmlBody,
      });

      return {
        status: 200,
        body: {
          ok: true,
          message: 'Message delivered successfully via SMTP. Thank you for connecting!',
        },
      };
    } catch {
      return {
        status: 502,
        body: {
          ok: false,
          error: 'SMTP server failed to deliver the message. Verify SMTP credentials.',
        },
      };
    }
  }

  // 3. Honest error when no email provider env variables are configured yet
  return {
    status: 503,
    body: {
      ok: false,
      error:
        'Email delivery service is not configured yet (set RESEND_API_KEY or SMTP_* environment variables). Please use the direct email link below.',
    },
  };
}

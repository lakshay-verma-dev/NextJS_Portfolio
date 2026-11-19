export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
  sanitizedData?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

// Standard RFC 5322 compliant email regex
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/**
 * Escapes HTML characters to prevent XSS / HTML injection in the email body
 */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Validates and sanitizes contact form submissions
 */
export function validateContactForm(data: unknown): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data || typeof data !== "object") {
    return {
      isValid: false,
      errors: { body: "Invalid request body" },
    };
  }

  const payload = data as Partial<ContactFormData>;

  // 1. Honeypot check (Bots fill hidden fields, real users do not)
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      isValid: false,
      errors: { honeypot: "Bot submission detected" },
    };
  }

  // 2. Name validation
  const rawName = typeof payload.name === "string" ? payload.name.trim() : "";
  if (!rawName) {
    errors.name = "Name is required";
  } else if (rawName.length < 2) {
    errors.name = "Name must be at least 2 characters";
  } else if (rawName.length > 100) {
    errors.name = "Name cannot exceed 100 characters";
  }

  // 3. Email validation
  const rawEmail = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (!rawEmail) {
    errors.email = "Email address is required";
  } else if (rawEmail.length > 254) {
    errors.email = "Email address is too long";
  } else if (!EMAIL_REGEX.test(rawEmail)) {
    errors.email = "Please provide a valid email address";
  }

  // 4. Subject validation
  const rawSubject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  if (!rawSubject) {
    errors.subject = "Subject is required";
  } else if (rawSubject.length < 2) {
    errors.subject = "Subject must be at least 2 characters";
  } else if (rawSubject.length > 200) {
    errors.subject = "Subject cannot exceed 200 characters";
  }

  // 5. Message validation
  const rawMessage = typeof payload.message === "string" ? payload.message.trim() : "";
  if (!rawMessage) {
    errors.message = "Message is required";
  } else if (rawMessage.length < 10) {
    errors.message = "Message must be at least 10 characters long";
  } else if (rawMessage.length > 5000) {
    errors.message = "Message cannot exceed 5,000 characters";
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    sanitizedData: isValid
      ? {
          name: rawName,
          email: rawEmail,
          subject: rawSubject,
          message: rawMessage,
        }
      : undefined,
  };
}

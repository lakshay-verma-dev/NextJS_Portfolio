import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY?.trim();

if (!apiKey) {
  console.warn(
    "[Resend Server SDK] RESEND_API_KEY is not defined in environment variables. Email dispatch will fail until configured."
  );
}

export const resend = new Resend(apiKey);

"use server";

import nodemailer from "nodemailer";

import {
  contactSchema,
  type ContactState,
  TRAP_FIELD,
} from "@/features/home-landing/components/contact/contact-schema";

const TIMEOUT_MS = 10_000;

/** Emails the message to me. Replying to it answers the sender. */
export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const read = (field: string) => String(formData.get(field) ?? "");
  if (read(TRAP_FIELD)) return { status: "sent" };

  const values = { name: read("name"), email: read("email"), message: read("message") };
  const result = contactSchema.safeParse(values);
  if (!result.success) {
    const errors: ContactState["errors"] = {};
    for (const { path, message } of result.error.issues) {
      errors[path[0] as keyof typeof values] ??= message;
    }
    return { status: "invalid", values, errors };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    console.error("The contact form needs the SMTP settings listed in .env.example.");
    return { status: "failed", values };
  }

  const { name, email, message } = result.data;
  const port = Number(SMTP_PORT) || 465;

  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
        connectionTimeout: TIMEOUT_MS,
        greetingTimeout: TIMEOUT_MS,
        socketTimeout: TIMEOUT_MS,
      })
      .sendMail({
        from: { name: "Portfolio", address: SMTP_USER },
        to: CONTACT_TO || SMTP_USER,
        replyTo: { name, address: email },
        subject: `Portfolio message from ${name}`,
        text: `${message}\n\n${name}\n${email}`,
      });
    return { status: "sent" };
  } catch (error) {
    console.error("The contact message was not sent.", error);
    return { status: "failed", values };
  }
}

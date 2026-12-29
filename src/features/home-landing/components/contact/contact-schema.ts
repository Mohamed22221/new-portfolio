import * as z from "zod/mini";

/** The rules of the contact form, checked in the browser and again on the server. */
export const contactSchema = z.object({
  name: z
    .string()
    .check(
      z.trim(),
      z.minLength(2, "Please add your name."),
      z.maxLength(80, "Please use a shorter name."),
    ),
  email: z.pipe(z.string().check(z.trim()), z.email("Please add a valid email address.")),
  message: z
    .string()
    .check(
      z.trim(),
      z.minLength(10, "Please write a few more words."),
      z.maxLength(4000, "Please keep your message under 4,000 characters."),
    ),
});

export type ContactValues = z.infer<typeof contactSchema>;

/** A field people never see. Only bots fill it in. */
export const TRAP_FIELD = "website";

export interface ContactState {
  status: "idle" | "invalid" | "failed" | "sent";
  /** What was sent, so a form without JavaScript doesn't lose it. */
  values?: ContactValues;
  errors?: Partial<Record<keyof ContactValues, string>>;
}

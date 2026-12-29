"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type SubmitEvent, startTransition, useActionState, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { SendIcon } from "@/constants/icons/global";
import {
  ContactField,
  fieldClassName,
} from "@/features/home-landing/components/contact/contact-field";
import {
  contactSchema,
  type ContactValues,
  TRAP_FIELD,
} from "@/features/home-landing/components/contact/contact-schema";
import { sendContactMessage } from "@/features/home-landing/components/contact/send-contact-message";
import { cn } from "@/lib/utils/cn";

const submitClassName =
  "h-12 rounded-full border-2 border-ink bg-[#c4f4df] text-base font-semibold text-ink shadow-[2px_2px_0_0_var(--color-ink)] transition-[translate,box-shadow,background-color] hover:-translate-0.5 hover:bg-mint hover:text-ink hover:shadow-[4px_4px_0_0_var(--color-ink)] active:translate-0.5 active:shadow-none has-[>svg]:px-7.5 motion-reduce:transition-none dark:hover:bg-mint dark:hover:text-ink";

/** An email with the message already in it, for when the form can't send. */
function getMailLink({ name, message }: ContactValues) {
  const subject = encodeURIComponent(`Message from ${name}`);
  return `${siteConfig.links.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
}

export function ContactForm() {
  const [round, setRound] = useState(0);

  return <MessageForm key={round} onRestart={() => setRound(round + 1)} />;
}

/**
 * Checks the message in the browser, then sends it with a server action. Without JavaScript the
 * same action receives the form directly.
 */
function MessageForm({ onRestart }: { onRestart: () => void }) {
  const [state, sendMessage, isSending] = useActionState(sendContactMessage, { status: "idle" });
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: state.values ?? { name: "", email: "", message: "" },
  });

  function handleSend(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;
    const formData = new FormData(event.currentTarget);
    void handleSubmit(() => startTransition(() => sendMessage(formData)))(event);
  }

  if (state.status === "sent") {
    return (
      <div
        role="status"
        className="flex min-h-80 flex-col items-center justify-center gap-3 text-center"
      >
        <span className="grid size-16 place-items-center rounded-full border-2 border-ink bg-[#c4f4df] text-ink motion-safe:animate-pop">
          <SendIcon className="size-7" />
        </span>
        <p className="font-heading text-2xl font-bold tracking-[-0.03em] tablet:text-3xl">
          Message sent.
        </p>
        <p className="text-copy">Thanks for writing. I’ll reply by email.</p>
        <Button variant="link" onClick={onRestart} className="mt-1 h-11 underline">
          Send another message
        </Button>
      </div>
    );
  }

  function getField(name: keyof ContactValues) {
    const id = `contact-${name}`;
    const error = formState.errors[name]?.message ?? state.errors?.[name];

    return {
      id,
      error,
      control: {
        id,
        required: true,
        defaultValue: state.values?.[name],
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${id}-error` : undefined,
        ...register(name),
      },
    };
  }
  const { control: nameControl, ...nameField } = getField("name");
  const { control: emailControl, ...emailField } = getField("email");
  const { control: messageControl, ...messageField } = getField("message");

  return (
    <form action={sendMessage} onSubmit={handleSend} noValidate className="grid gap-4">
      <div className="grid gap-4 min-[24rem]:grid-cols-2 min-[24rem]:gap-3 tablet:gap-4.75">
        <ContactField label="Your name" {...nameField}>
          <Input
            type="text"
            autoComplete="name"
            placeholder="Full name"
            className={cn(fieldClassName, "h-11.5 max-tablet:px-2.5 lg:h-12")}
            {...nameControl}
          />
        </ContactField>
        <ContactField label="Email" {...emailField}>
          <Input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={cn(fieldClassName, "h-11.5 max-tablet:px-2.5 lg:h-12")}
            {...emailControl}
          />
        </ContactField>
      </div>
      <ContactField label="Message" {...messageField}>
        <Textarea
          placeholder="What would you like to talk about?"
          className={cn(fieldClassName, "max-h-80 min-h-28 py-3 max-tablet:px-2.5 lg:min-h-22")}
          {...messageControl}
        />
      </ContactField>
      <input
        type="text"
        name={TRAP_FIELD}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button
          type="submit"
          variant="ghost"
          aria-disabled={isSending}
          className={cn(submitClassName, "max-tablet:w-full")}
        >
          {isSending ? "Sending…" : "Send message"}
          <SendIcon className="ml-1 size-4.75" />
        </Button>
        <p role="alert" className="max-w-80 text-sm leading-snug font-medium empty:hidden">
          {state.status === "failed" && !isSending && state.values && (
            <>
              Your message wasn’t sent.{" "}
              <a href={getMailLink(state.values)} className="font-semibold underline">
                Send it from your email app
              </a>{" "}
              instead.
            </>
          )}
        </p>
      </div>
    </form>
  );
}

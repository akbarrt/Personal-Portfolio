import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Fields = {
  name: string;
  email: string;
  message: string;
  website: string;
};

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const emptyFields: Fields = {
  name: "",
  email: "",
  message: "",
  website: "",
};

const labelClass = "block text-sm font-medium";
const fieldClass =
  "mt-2 block w-full rounded-sm border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted";
const errorClass = "mt-1 text-sm text-accent";

function validate(fields: Fields): FieldErrors {
  const errors: FieldErrors = {};

  if (!fields.name.trim()) {
    errors.name = "Enter your name.";
  }

  if (!fields.email.trim()) {
    errors.email = "Enter your email.";
  } else if (!EMAIL_PATTERN.test(fields.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.message.trim()) {
    errors.message = "Write a message.";
  }

  return errors;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);

  const updateField =
    (field: keyof Fields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFields((current) => ({ ...current, [field]: value }));

      if (field !== "website") {
        setErrors((current) => ({ ...current, [field]: undefined }));
      }
    };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    setFormError(null);

    if (fields.website.trim()) {
      setStatus("success");
      return;
    }

    const nextErrors = validate(fields);
    setErrors(nextErrors);

    const firstInvalid = (["name", "email", "message"] as const).find(
      (key) => nextErrors[key],
    );
    if (firstInvalid) {
      setStatus("idle");
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    if (!supabase) {
      setStatus("error");
      setFormError("The form is not connected.");
      return;
    }

    setStatus("submitting");

    const { error } = await supabase.from("messages").insert({
      name: fields.name.trim(),
      email: fields.email.trim(),
      message: fields.message.trim(),
    });

    if (error) {
      setStatus("error");
      setFormError("Could not send the message. Try again.");
      return;
    }

    setFields(emptyFields);
    setStatus("success");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className="max-w-xl"
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={fields.name}
            onChange={updateField("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id="name-error" className={errorClass}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={fields.email}
            onChange={updateField("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
          />
          {errors.email ? (
            <p id="email-error" className={errorClass}>
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="message" className={labelClass}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={2000}
            value={fields.message}
            onChange={updateField("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={fieldClass}
          />
          {errors.message ? (
            <p id="message-error" className={errorClass}>
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={fields.website}
            onChange={updateField("website")}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : "Send message"}
        </Button>

        {status === "success" ? (
          <p role="status" className="text-sm">
            Message sent.
          </p>
        ) : null}
      </div>

      {status === "error" && formError ? (
        <p role="alert" className="mt-4 text-sm text-accent">
          {formError}
        </p>
      ) : null}
    </form>
  );
}

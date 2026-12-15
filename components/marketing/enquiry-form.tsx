"use client";

import { useState, type FormEvent } from "react";
import { goals, preferredTimes } from "@/lib/site";
import { ArrowUpRight, CheckIcon } from "@/components/ui/icons";

type FormKind = "enquiry" | "trial";
type FormStatus = "idle" | "submitting" | "success" | "error";

type EnquiryFormProps = {
  kind: FormKind;
  className?: string;
};

type ApiError = {
  error?: {
    message?: string;
    fields?: Record<string, string>;
  };
};

const inputClass =
  "mt-2 w-full rounded-none border-0 border-b border-ink/35 bg-transparent py-3 text-lg text-ink outline-none transition-colors placeholder:text-muted focus:border-brick focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick";

export function EnquiryForm({ kind, className = "" }: EnquiryFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const id = (field: string) => `${kind}-${field}`;
  const endpoint =
    kind === "trial" ? "/api/public/free-trials" : "/api/public/enquiries";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const payload = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      interest: String(form.get("interest") ?? ""),
      message: String(form.get("message") ?? ""),
      preferredTime:
        kind === "trial" ? String(form.get("preferredTime") ?? "") : undefined,
      consent: form.get("consent") === "on",
      website: String(form.get("website") ?? ""),
    };

    setStatus("submitting");
    setErrors({});
    setFormError("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | ApiError
        | null;

      if (response.ok) {
        setSubmittedName(payload.name);
        setStatus("success");
        return;
      }

      setErrors(data?.error?.fields ?? {});
      setFormError(
        data?.error?.message ?? "Something went wrong. Please try again.",
      );
      setStatus("error");
    } catch {
      setFormError(
        "We could not reach the gym. Check your connection and try again.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={`border-t-8 border-ink bg-paper p-6 text-ink sm:p-8 ${className}`}
        role="status"
      >
        <CheckIcon className="h-10 w-10 text-ink" />
        <h3 className="display-face mt-6 text-4xl">Request received.</h3>
        <p className="mt-5 max-w-md text-lg leading-8 text-muted">
          Thanks{submittedName ? `, ${submittedName}` : ""}. We will call you
          to confirm a time. If you need us sooner, use the phone number on the
          contact page.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setErrors({});
            setFormError("");
            setSubmittedName("");
          }}
          className="label-face mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 transition-colors hover:text-brick"
        >
          Send another request
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`border-t-8 border-brick bg-paper p-6 text-ink sm:p-8 ${className}`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="display-face text-3xl">
          {kind === "trial" ? "Book your trial" : "Send an enquiry"}
        </h2>
        <span className="label-face text-muted">
          {kind === "trial" ? "Free · 1 session" : "Reply within 1 day"}
        </span>
      </div>

      {formError ? (
        <div
          role="alert"
          className="mt-6 border border-brick bg-brick/10 px-4 py-3 text-sm text-brick"
        >
          {formError}
        </div>
      ) : null}

      <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="label-face">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("name")}
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? id("name-error") : undefined}
            className={inputClass}
          />
          {errors.name ? (
            <p id={id("name-error")} className="mt-1 text-sm text-brick">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={id("phone")} className="label-face">
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            required
            minLength={7}
            maxLength={24}
            inputMode="tel"
            autoComplete="tel"
            placeholder="+92 300 000 0000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? id("phone-error") : undefined}
            className={inputClass}
          />
          {errors.phone ? (
            <p id={id("phone-error")} className="mt-1 text-sm text-brick">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={id("email")} className="label-face">
            Email <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            maxLength={160}
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? id("email-error") : undefined}
            className={inputClass}
          />
          {errors.email ? (
            <p id={id("email-error")} className="mt-1 text-sm text-brick">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={id("interest")} className="label-face">
            Interested in <span aria-hidden="true">*</span>
          </label>
          <select
            id={id("interest")}
            name="interest"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? id("interest-error") : undefined}
            className={inputClass}
          >
            <option value="" disabled>
              Choose one
            </option>
            {goals.map((goal) => (
              <option key={goal.value} value={goal.value}>
                {goal.label}
              </option>
            ))}
          </select>
          {errors.interest ? (
            <p id={id("interest-error")} className="mt-1 text-sm text-brick">
              {errors.interest}
            </p>
          ) : null}
        </div>

        {kind === "trial" ? (
          <div className="sm:col-span-2">
            <label htmlFor={id("preferredTime")} className="label-face">
              Preferred time <span aria-hidden="true">*</span>
            </label>
            <select
              id={id("preferredTime")}
              name="preferredTime"
              required
              defaultValue=""
              aria-invalid={Boolean(errors.preferredTime)}
              aria-describedby={
                errors.preferredTime ? id("preferredTime-error") : undefined
              }
              className={inputClass}
            >
              <option value="" disabled>
                Choose a window
              </option>
              {preferredTimes.map((time) => (
                <option key={time.value} value={time.value}>
                  {time.label}
                </option>
              ))}
            </select>
            {errors.preferredTime ? (
              <p
                id={id("preferredTime-error")}
                className="mt-1 text-sm text-brick"
              >
                {errors.preferredTime}
              </p>
            ) : null}
          </div>
        ) : (
          <div className="sm:col-span-2">
            <label htmlFor={id("message")} className="label-face">
              What are you working towards?{" "}
              <span className="normal-case tracking-normal">(optional)</span>
            </label>
            <textarea
              id={id("message")}
              name="message"
              rows={4}
              maxLength={1000}
              placeholder="A goal, an injury, a question, or just say hello."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? id("message-error") : undefined}
              className={`${inputClass} resize-y`}
            />
            {errors.message ? (
              <p id={id("message-error")} className="mt-1 text-sm text-brick">
                {errors.message}
              </p>
            ) : null}
          </div>
        )}
      </div>

      <div className="mt-6">
        <label
          htmlFor={id("consent")}
          className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted"
        >
          <input
            id={id("consent")}
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? id("consent-error") : undefined}
            className="mt-1 h-5 w-5 shrink-0 accent-brick"
          />
          <span>
            I agree to be contacted about this request. No mailing list, no
            sales calls.
          </span>
        </label>
        {errors.consent ? (
          <p id={id("consent-error")} className="mt-1 text-sm text-brick">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input
          id={id("website")}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="label-face mt-7 flex w-full items-center justify-between gap-4 border border-ink bg-ink px-5 py-4 text-paper transition-colors hover:border-brick hover:bg-brick disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>
          {status === "submitting"
            ? "Sending…"
            : kind === "trial"
              ? "Book my trial"
              : "Send enquiry"}
        </span>
        <ArrowUpRight className="h-5 w-5" />
      </button>

      <p className="mt-4 text-xs leading-5 text-muted">
        We only use these details to reply to you. If the form fails, call the
        gym directly.
      </p>
    </form>
  );
}

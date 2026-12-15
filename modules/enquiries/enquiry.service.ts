import "server-only";

import { randomUUID } from "node:crypto";
import { checkRateLimit } from "./enquiry.rate-limit";
import { saveEnquiry } from "./enquiry.repository";
import type { EnquiryKind, FieldErrors } from "./enquiry.types";
import { enquiryInputSchema, fieldErrors } from "./enquiry.validation";

type SubmitEnquiryOptions = {
  kind: EnquiryKind;
  ip: string;
};

export type SubmitEnquiryResult =
  | { ok: true; status: 201 }
  | {
      ok: false;
      status: 400 | 429 | 500;
      code: "VALIDATION_ERROR" | "RATE_LIMITED" | "INTERNAL_ERROR";
      message: string;
      fields?: FieldErrors;
      retryAfter?: number;
    };

export async function submitEnquiry(
  input: unknown,
  options: SubmitEnquiryOptions,
): Promise<SubmitEnquiryResult> {
  const parsed = enquiryInputSchema.safeParse(input);

  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      code: "VALIDATION_ERROR",
      message: "Check the highlighted fields and try again.",
      fields: fieldErrors(parsed.error),
    };
  }

  if (parsed.data.website) {
    return { ok: true, status: 201 };
  }

  if (options.kind === "trial" && !parsed.data.preferredTime) {
    return {
      ok: false,
      status: 400,
      code: "VALIDATION_ERROR",
      message: "Check the highlighted fields and try again.",
      fields: { preferredTime: "Choose a preferred time." },
    };
  }

  const rateLimit = checkRateLimit(options.ip);

  if (!rateLimit.ok) {
    return {
      ok: false,
      status: 429,
      code: "RATE_LIMITED",
      message: "Too many requests. Please try again in a few minutes.",
      retryAfter: rateLimit.retryAfter,
    };
  }

  try {
    await saveEnquiry({
      id: randomUUID(),
      kind: options.kind,
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || undefined,
      interest: parsed.data.interest,
      message: parsed.data.message || undefined,
      preferredTime:
        options.kind === "trial" ? parsed.data.preferredTime : undefined,
      createdAt: new Date().toISOString(),
      source: "public-site",
    });

    return { ok: true, status: 201 };
  } catch {
    return {
      ok: false,
      status: 500,
      code: "INTERNAL_ERROR",
      message: "We could not save your request. Please call us instead.",
    };
  }
}

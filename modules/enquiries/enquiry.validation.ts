import { z } from "zod";
import type { FieldErrors } from "./enquiry.types";

export const enquiryInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Enter your name." })
    .max(80, { error: "Keep your name under 80 characters." }),
  phone: z
    .string()
    .trim()
    .min(7, { error: "Enter a phone number we can reach you on." })
    .max(24, { error: "Enter a valid phone number." }),
  email: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.email({ error: "Enter a valid email address." }).max(160).optional(),
  ),
  interest: z.enum(
    [
      "strength",
      "conditioning",
      "personal-training",
      "group-classes",
      "mobility",
      "not-sure",
    ],
    { error: "Choose what you are interested in." },
  ),
  message: z
    .string()
    .trim()
    .max(1000, { error: "Keep your message under 1,000 characters." })
    .optional()
    .default(""),
  preferredTime: z
    .enum(["morning", "afternoon", "evening", "weekend", "any"])
    .optional(),
  consent: z.literal(true, {
    error: "Please agree before sending your details.",
  }),
  website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquiryInputSchema>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};

  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) {
      errors[key] = issue.message;
    }
  }

  return errors;
}

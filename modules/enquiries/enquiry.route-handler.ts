import "server-only";

import { submitEnquiry } from "./enquiry.service";
import type { EnquiryKind } from "./enquiry.types";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

export async function handleEnquiryRequest(
  request: Request,
  kind: EnquiryKind,
): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Send a valid JSON body.",
        },
      },
      { status: 400 },
    );
  }

  const result = await submitEnquiry(body, { kind, ip: clientIp(request) });

  if (!result.ok) {
    const headers = result.retryAfter
      ? { "Retry-After": String(result.retryAfter) }
      : undefined;

    return Response.json(
      {
        error: {
          code: result.code,
          message: result.message,
          fields: result.fields,
        },
      },
      { status: result.status, headers },
    );
  }

  return Response.json({ data: { received: true } }, { status: 201 });
}

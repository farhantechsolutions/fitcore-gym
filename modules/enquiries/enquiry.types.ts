export type EnquiryKind = "enquiry" | "trial";

export type EnquiryRecord = {
  id: string;
  kind: EnquiryKind;
  name: string;
  phone: string;
  email?: string;
  interest: string;
  message?: string;
  preferredTime?: string;
  createdAt: string;
  source: "public-site";
};

export type FieldErrors = Record<string, string>;

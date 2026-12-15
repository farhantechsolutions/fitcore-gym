import { handleEnquiryRequest } from "@/modules/enquiries/enquiry.route-handler";

export async function POST(request: Request) {
  return handleEnquiryRequest(request, "enquiry");
}

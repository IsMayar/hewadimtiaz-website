import type { ContactInput } from "./contact.schema.js";
import { sendInquiry } from "../../services/mail.service.js";

export type InquirySender = (input: ContactInput) => Promise<void>;
export const deliverContact: InquirySender = sendInquiry;

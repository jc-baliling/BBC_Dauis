import { z } from "zod";

// Avoid runtime code generation under the production script policy.
z.config({ jitless: true });

const name = z.string().trim().min(1).max(80);
const message = z.string().trim().min(1).max(600);
const phone = z.string().trim().max(24).refine(
  value => !value || (/^\+?[\d ()-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""))),
  "Enter a phone number with 7 to 15 digits.",
);
const website = z.literal("").optional();
const consent = z.literal(true);
const token = z.string().min(1).max(2048);

export const contactSchema = z.strictObject({
  name, phone: phone.optional(), website,
  email: z.union([z.email().max(254), z.literal("")]).optional(),
  type: z.enum(["message", "prayer", "decision"]),
  body: message,
});
export const downloadSchema = z.strictObject({
  name: name.or(z.literal("")).optional(), phone: phone.optional(), website,
});
export const submissions = {
  contact: contactSchema.extend({ consent, token }).transform(data => ({ ...data, kind: "contact" as const })),
  requests: z.strictObject({
    name, website, consent, token, message,
    type: z.enum(["prayer", "dedication", "greeting"]),
  }).transform(data => ({ ...data, kind: "requests" as const })),
  download: downloadSchema.extend({ consent }).refine(data => data.name || data.phone)
    .transform(data => ({ ...data, kind: "download" as const })),
};

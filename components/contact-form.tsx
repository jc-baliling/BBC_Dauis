"use client";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/src/content/schemas";
import { toast } from "sonner";
import { z } from "zod";
import { trackChurchEvent } from "@/lib/analytics";
type Values = z.input<typeof contactSchema>;
export function ContactForm() {
  const searchParams = useSearchParams();
  const requestedType = searchParams.get("type");
  const initialType = requestedType === "prayer" || requestedType === "decision" ? requestedType : "message";
  const form = useForm<Values>({ resolver: zodResolver(contactSchema), defaultValues: { name: "", phone: "", email: "", type: initialType, body: "", website: "" } });
  const submit = form.handleSubmit(async (values) => { try { const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(values) }); const data = await response.json(); if (!response.ok) throw new Error(data.error); trackChurchEvent(values.type === "prayer" ? "prayer_submit" : "contact_submit"); toast.success("Your message has been sent."); form.reset(); } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to send your message."); } });
  return <form className="church-form" onSubmit={submit}><label>Name<input {...form.register("name")} autoComplete="name" required maxLength={100}/>{form.formState.errors.name&&<small>{form.formState.errors.name.message}</small>}</label><label>Phone (optional)<input {...form.register("phone")} type="tel" autoComplete="tel" maxLength={40}/></label><label>Email (optional)<input {...form.register("email")} type="email" autoComplete="email" maxLength={254}/></label><label>Message type<select {...form.register("type")}><option value="message">Message</option><option value="prayer">Prayer request</option><option value="decision">Faith decision</option></select></label><label>Message or prayer request<textarea {...form.register("body")} required rows={5} maxLength={5000}/>{form.formState.errors.body&&<small>{form.formState.errors.body.message}</small>}</label><label className="honeypot" aria-hidden="true">Leave this field empty<input {...form.register("website")} tabIndex={-1} autoComplete="off"/></label><button className="button button-primary" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting ? "Sending…" : "Send Message"}</button></form>
}

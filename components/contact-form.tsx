"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/src/content/schemas";
import { toast } from "sonner";
import { z } from "zod";
import { trackChurchEvent } from "@/lib/analytics";
import { SubmissionGuard, verification } from "./submission-guard";

export function ContactForm() {
  const requested = useSearchParams().get("type");
  const [attempt, setAttempt] = useState(0);
  const form = useForm<z.input<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "", phone: "", email: "", body: "", website: "",
      type: requested === "prayer" || requested === "decision" ? requested : "message",
    },
  });
  const { errors, isSubmitting } = form.formState;
  const submit = form.handleSubmit(async (values, event) => {
    try {
      const check = verification(event?.target);
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ...check }),
      });
      if (!response.ok) throw new Error((await response.json()).error);
      trackChurchEvent(values.type === "prayer" ? "prayer_submit" : "contact_submit");
      toast.success("Your message has been sent.");
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send your message.");
    } finally {
      setAttempt(value => value + 1);
    }
  });
  return (
    <form className="church-form" method="post" onSubmit={submit}>
      <label>Name<input {...form.register("name")} autoComplete="name" required maxLength={80} />
        {errors.name && <small>{errors.name.message}</small>}
      </label>
      <label>Phone (optional)<input {...form.register("phone")} type="tel" autoComplete="tel" maxLength={24} />
        {errors.phone && <small>{errors.phone.message}</small>}
      </label>
      <label>Email (optional)<input {...form.register("email")} type="email" autoComplete="email" maxLength={254} />
        {errors.email && <small>{errors.email.message}</small>}
      </label>
      <label>Message type
        <select {...form.register("type")}>
          <option value="message">Message</option>
          <option value="prayer">Prayer request</option>
          <option value="decision">Faith decision</option>
        </select>
      </label>
      <label>Message or prayer request
        <textarea {...form.register("body")} required rows={5} maxLength={600} />
        {errors.body && <small>{errors.body.message}</small>}
      </label>
      <label className="honeypot" aria-hidden="true">Leave this field empty
        <input {...form.register("website")} tabIndex={-1} autoComplete="off" />
      </label>
      <SubmissionGuard action="contact" key={attempt} />
      <button className="button button-primary" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

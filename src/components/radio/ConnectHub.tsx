"use client";
import { station } from "@/src/content/radio";
import { SubmissionGuard, verification } from "@/components/submission-guard";
import { submissions } from "@/src/content/schemas";
import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { SectionLabel, Call, Social } from "./Shared";
export function ConnectHub({ standalone = false }) {
  const [attempt, setAttempt] = useState(0);
  const [pending, setPending] = useState(false),
    [error, setError] = useState(""),
    [sent, setSent] = useState(false);
  const success = "Thank you! Received by our studio team.";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setPending(true);
    setError("");
    setSent(false);
    try {
      const fields = {
        ...Object.fromEntries(new FormData(form)), ...verification(form),
      };
      if (!submissions.requests.safeParse(fields).success) {
        setError("Please check your name, message and consent.");
        return;
      }
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!response.ok) {
        const message = (await response.json()).error;
        setError(message);
        toast.error(message);
        return;
      }
      form.reset();
      setSent(true);
      toast.success(success);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Please try again.";
      setError(message);
      toast.error(message);
    } finally {
      setAttempt(value => value + 1);
      setPending(false);
    }
  }
  return (
    <section className="ar-wrap ar-section grid lg:grid-cols-12 gap-6">
      <div className="ar-box lg:col-span-7">
        <SectionLabel>Listener Interaction</SectionLabel>
        {!standalone && <h2>Send a Song Dedication or Prayer Request</h2>}
        <p>
          Share a note with our broadcast team in {station.city}. We read
          listener requests live on the air.
        </p>
        <form className="grid lg:grid-cols-2 gap-4" method="post" onSubmit={submit}>
          <input
            type="text"
            name="website"
            hidden
            tabIndex={-1}
            autoComplete="off"
            aria-label="Leave blank"
          />
          <label htmlFor="listener">
            Your Name
            <input
              id="listener"
              name="name"
              placeholder="e.g. Maria from Dauis"
              required
              maxLength={80}
              aria-describedby="ar-error"
            />
          </label>
          <label htmlFor="kind">
            Request Type
            <select id="kind" name="type" aria-describedby="ar-error">
              <option value="prayer">Prayer Request</option>
              <option value="dedication">Song Dedication</option>
              <option value="greeting">Listener Greeting</option>
            </select>
          </label>
          <label className="lg:col-span-2" htmlFor="note">
            Message for the Studio
            <textarea
              rows={3}
              id="note"
              name="message"
              required
              maxLength={600}
              placeholder="Write your prayer request or song dedication here..."
              aria-describedby="ar-error"
            />
          </label>
          <SubmissionGuard action="requests" key={attempt} />
          <button disabled={pending} className="ar-btn">
            <Send size={17} />
            {pending ? "Sending…" : "Send to Studio"}
          </button>
          <div aria-live="polite">
            {sent && success}
            <span id="ar-error" role="alert">
              {error}
            </span>
          </div>
        </form>
      </div>
      <aside className="ar-box ar-dark lg:col-span-5">
        <SectionLabel>Direct Studio Line</SectionLabel>
        <h3>Call Anchor Radio 106.9FM</h3>
        <p>
          Speak directly with our on-air team in {station.city} for live prayer,
          dedications, or broadcast inquiries.
        </p>
        <Call />
        <Social>Follow on Facebook</Social>
      </aside>
    </section>
  );
}

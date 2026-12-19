"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { contactNumber, phoneLink } from "@/src/content/contact";

const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type Action = "requests" | "contact" | "download";
type Widget = {
  render(node: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
};

export function SubmissionGuard({ action }: { action: Action }) {
  const node = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const challenge = action !== "download";
  useEffect(() => {
    const api = (window as Window & { turnstile?: Widget }).turnstile;
    if (!ready || !node.current || !api || !sitekey) return;
    const id = api.render(node.current, {
      sitekey, action, size: "flexible", "response-field-name": "token",
      "error-callback": () => setFailed(true),
      callback: () => setFailed(false),
    });
    return () => api.remove(id);
  }, [ready, action]);

  return (
    <div className="submission-guard lg:col-span-full">
      <small>
        {action === "requests"
          ? "Studio staff use your name and message to review your request. We may share it anonymously on air. Leave out identifying details."
          : action === "contact"
            ? "Church staff use your name, message and optional contact details to respond to you."
            : "Church staff use your optional name and phone number to follow up about the guide. You can skip this and download privately."}
        {" "}We keep submissions for up to 90 days. For earlier removal, call{" "}
        <a className="underline" href={phoneLink}>{contactNumber}</a>.
        {challenge && " Cloudflare Turnstile checks for spam."}
      </small>
      <label>
        <input type="checkbox" name="consent" required />
        I agree to this use of my information.
      </label>
      {challenge && sitekey && <>
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={() => setReady(true)} onError={() => setFailed(true)} />
        <div ref={node} />
      </>}
      {challenge && (!sitekey || failed) && (
        <small role="alert">Verification is unavailable. Please call us or try again later.</small>
      )}
    </div>
  );
}

export function verification(form: HTMLFormElement) {
  const fields = new FormData(form);
  const token = fields.get("token");
  if (!token) throw new Error("Please complete the spam check before submitting.");
  return { token, consent: fields.has("consent") };
}

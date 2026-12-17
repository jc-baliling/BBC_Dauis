"use client";
export type ChurchEvent = "radio_play" | "plan_visit_click" | "directions_click" | "call_click" | "pdf_download" | "contact_submit" | "prayer_submit";
export function trackChurchEvent(event: ChurchEvent) { if (typeof window === "undefined") return; window.dispatchEvent(new CustomEvent("church-analytics", { detail: { event } })); const w = window as Window & { dataLayer?: Array<Record<string, string>> }; w.dataLayer?.push({ event }); }

"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { downloadSchema } from "@/src/content/schemas";
import { z } from "zod";
import { toast } from "sonner";
import { trackChurchEvent } from "@/lib/analytics";
import { useRouter } from "next/navigation";
type Values = z.input<typeof downloadSchema>;
export function DownloadForm() {
  const router = useRouter();
  const form = useForm<Values>({ resolver: zodResolver(downloadSchema), defaultValues: { name: "", phone: "", website: "" } });
  const download = async (withLead: boolean) => { try { if (withLead) await form.handleSubmit(async (values) => { const response = await fetch("/api/download", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(values) }); const data = await response.json(); if (!response.ok) throw new Error(data.error); })(); else { const response = await fetch("/api/download"); if (!response.ok) throw new Error("The church PDF has not been provided yet."); } trackChurchEvent("pdf_download"); router.push("/downloads/your-new-life-in-christ.pdf"); } catch (error) { toast.error(error instanceof Error ? error.message : "The church PDF has not been provided yet."); } };
  return <form className="church-form download-form" onSubmit={(event)=>{event.preventDefault();void download(true)}}><p>Get the free Your New Life In Christ guide.</p><label>Name (optional)<input {...form.register("name")} autoComplete="name" maxLength={100}/></label><label>Phone (optional)<input {...form.register("phone")} type="tel" autoComplete="tel" maxLength={40}/></label><label className="honeypot" aria-hidden="true">Leave this field empty<input {...form.register("website")} tabIndex={-1} autoComplete="off"/></label><button className="button button-primary" type="submit">Download Free PDF</button><button className="download-skip" type="button" onClick={()=>void download(false)}>Skip and download</button></form>
}

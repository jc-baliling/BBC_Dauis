"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { downloadSchema } from "@/src/content/schemas";
import { z } from "zod";
import { toast } from "sonner";
import { trackChurchEvent } from "@/lib/analytics";
import { SubmissionGuard } from "./submission-guard";
import { useWatch } from "react-hook-form";

type Values = z.input<typeof downloadSchema>;
export function DownloadForm() {
  const form = useForm<Values>({
    resolver: zodResolver(downloadSchema),
    defaultValues: { name: "", phone: "", website: "" },
  });
  const [name, phone] = useWatch({ control: form.control, name: ["name", "phone"] });
  const download = async (values?: Values, consent = false) => {
    try {
      const file = await fetch("/downloads/your-new-life-in-christ.pdf");
      if (
        !file.ok ||
        !file.headers.get("content-type")?.includes("application/pdf")
      )
        throw new Error("The church PDF has not been provided yet.");
      const pdf = await file.blob();
      if (values && (values.name || values.phone)) {
        const response = await fetch("/api/download", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ...values, consent }),
        });
        if (!response.ok) throw new Error((await response.json()).error);
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(pdf);
      link.download = "your-new-life-in-christ.pdf";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      trackChurchEvent("pdf_download");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Download failed. Please try again.",
      );
    }
  };
  return (
    <form
      className="church-form download-form"
      method="post"
      onSubmit={form.handleSubmit((values, event) =>
        download(values, new FormData(event?.target).has("consent")))}
    >
      <p>Get the free Your New Life In Christ guide.</p>
      <label>
        Name (optional)
        <input {...form.register("name")} autoComplete="name" maxLength={80} />
        <small>{form.formState.errors.name?.message}</small>
      </label>
      <label>
        Phone (optional)
        <input
          {...form.register("phone")}
          type="tel"
          autoComplete="tel"
          maxLength={24}
        />
        <small>{form.formState.errors.phone?.message}</small>
      </label>
      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input {...form.register("website")} tabIndex={-1} autoComplete="off" />
      </label>
      {(name || phone) && <SubmissionGuard action="download" />}
      <button className="button button-primary" type="submit" disabled={form.formState.isSubmitting}>
        Download Free PDF
      </button>
      <button
        className="download-skip"
        type="button"
        onClick={() => void download()}
      >
        Skip and download
      </button>
    </form>
  );
}

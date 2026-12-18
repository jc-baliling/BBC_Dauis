"use client";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { DownloadForm } from "@/components/download-form";
import { church as c } from "@/src/content/landing";
export function GospelCard() {
  const [show, setShow] = useState(false);
  return (
    <article className="stack card study">
      <p className="kicker">{c.gospelLabel}</p>
      <h2>{c.gospelTitle}</h2>
      <p>{c.gospelBody}</p>
      {show ? (
        <DownloadForm />
      ) : (
        <button className="pill white" onClick={() => setShow(true)}>
          {c.download}
          <ArrowRight />
        </button>
      )}
    </article>
  );
}

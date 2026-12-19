"use client";
import { Accordion } from "@base-ui/react/accordion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { phoneLink, station } from "@/src/content/radio";
const items = [
  ["What frequency is Anchor Radio?", station.frequency],
  ["Can I listen outside Bohol?", "Yes, online 24/7."],
  [
    "Does the stream work on my phone?",
    "Yes, open this page and press Play Live Radio.",
  ],
  [
    "How do I request a song?",
    <>
      Use the{" "}
      <Link className="underline" href="/requests">
        Requests page
      </Link>{" "}
      or call <a href={phoneLink}>{station.hotline}</a>.
    </>,
  ],
] as const;
export function FAQ() {
  return (
    <div>
      <h2>Frequently asked questions</h2>
      <Accordion.Root>
        {items.map(([q, a]) => (
          <Accordion.Item key={q}>
            <Accordion.Header>
              <Accordion.Trigger className="ar-row w-full text-left">
                {q}
                <ChevronDown size={18} />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="pb-5">{a}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}

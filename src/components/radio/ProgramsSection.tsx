"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { programsFor } from "@/src/content/radio";
import { SectionLabel } from "./Shared";
import { ProgramCard } from "./ProgramCard";
const filters = [
  ["all", "All Programs"],
  ["weekday", "Weekdays"],
  ["saturday", "Saturdays"],
] as const;

function programCards(id: (typeof filters)[number][0], standalone: boolean) {
  const shows = programsFor(id);
  if (!standalone) {
    shows.sort((a, b) => Number("artwork" in b) - Number("artwork" in a));
  }
  const cards = new Map<string, typeof shows>();
  for (const show of shows) {
    const key = "cardGroup" in show ? show.cardGroup : show.program;
    const group = cards.get(key);
    if (group) group.push(show);
    else cards.set(key, [show]);
  }
  return Array.from(cards.values());
}

export function ProgramsSection({ standalone = false }) {
  const grid = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("all");
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    function updateEdges() {
      if (!el) return;
      setEdges({
        start: el.scrollLeft <= 1,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
      });
    }
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    el.addEventListener("scroll", updateEdges);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", updateEdges);
    };
  }, [active]);

  function scrollPrograms(direction: number) {
    const el = grid.current;
    if (!el) return;
    const gap = parseFloat(getComputedStyle(el).columnGap);
    el.scrollBy({ left: direction * (el.clientWidth + gap) / 3 });
  }

  return (
    <section className="ar-wrap ar-section">
      <Tabs defaultValue="all" onValueChange={(value) => setActive(String(value))}>
        <div className="flex flex-wrap justify-between items-end gap-5 mb-6">
          {!standalone && (
            <div>
              <SectionLabel>Weekly Broadcast Lineup</SectionLabel>
              <h2>Programs Through the Week</h2>
            </div>
          )}
          <div className="flex items-center gap-3">
            <TabsList aria-label="Filter programs" activateOnFocus>
              {filters.map(([id, name]) => (
                <TabsTrigger key={id} value={id}>
                  {name}
                </TabsTrigger>
              ))}
            </TabsList>
            {!standalone && !(edges.start && edges.end) && (
              <div className="flex gap-2">
                <button type="button" aria-label="Scroll programs left" className="program-arrow"
                  disabled={edges.start} onClick={() => scrollPrograms(-1)}>
                  <ChevronLeft size={20} />
                </button>
                <button type="button" aria-label="Scroll programs right" className="program-arrow"
                  disabled={edges.end} onClick={() => scrollPrograms(1)}>
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
        {filters.map(([id]) => (
          <TabsContent key={id} value={id}>
            <div
              className={standalone ? "program-grid grid lg:grid-cols-3 gap-6" : "program-grid program-strip grid gap-6"}
              ref={!standalone && id === active ? grid : undefined}
            >
              {programCards(id, standalone).map((shows) => (
                <ProgramCard key={shows[0].program} shows={shows} />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

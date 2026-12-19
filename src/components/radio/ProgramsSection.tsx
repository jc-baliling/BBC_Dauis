"use client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { programs } from "@/src/content/radio";
import { SectionLabel } from "./Shared";
import { ProgramCard } from "./ProgramCard";
const filters = [
  ["all", "All Shows"],
  ["weekday", "Weekdays"],
  ["saturday", "Saturdays"],
];
export function ProgramsSection({ standalone = false }) {
  return (
    <section className="ar-wrap ar-section">
      <Tabs defaultValue="all">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-6">
          {!standalone && (
            <div>
              <SectionLabel>Weekly Broadcast Lineup</SectionLabel>
              <h2>Programs Through the Week</h2>
            </div>
          )}
          <TabsList aria-label="Filter programs" activateOnFocus>
            {filters.map(([id, name]) => (
              <TabsTrigger key={id} value={id}>
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {filters.map(([id]) => (
          <TabsContent key={id} value={id}>
            <div className="program-grid grid lg:grid-cols-3 gap-6">
              {programs
                .filter((s) => id === "all" || s.days === id)
                .map((s) => (
                  <ProgramCard key={s.program} show={s} />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

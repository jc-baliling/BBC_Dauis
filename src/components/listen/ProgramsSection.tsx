"use client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { programs } from "@/src/content/programs";
import { ProgramCard } from "./ProgramCard";
const filters = [
  ["all", "All Programs"],
  ["weekday", "Weekdays"],
  ["saturday", "Saturdays"],
] as const;
export function ProgramsSection() {
  return (
    <section id="programs">
      <div className="bounds">
        <Tabs defaultValue="all">
          <div className="split">
            <div>
              <p className="kicker">Weekly Broadcast Lineup</p>
              <h2>Programs Through the Week</h2>
            </div>
            <TabsList aria-label="Filter programs by day" activateOnFocus>
              {filters.map(([value, label]) => (
                <TabsTrigger key={value} value={value}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          {filters.map(([value]) => (
            <TabsContent key={value} value={value}>
              <div className="program-grid">
                {programs
                  .filter((p) => value === "all" || p.days === value)
                  .map((p) => (
                    <ProgramCard key={p.program} item={p} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

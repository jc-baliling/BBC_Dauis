import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { gatherings as g } from "@/src/content/services";
export function ScheduleTabs() {
  return (
    <Tabs defaultValue={g.tabs[0].name} className="timetable">
      <div className="split">
        <div>
          <p className="kicker">{g.label}</p>
          <h2>{g.title}</h2>
        </div>
        <TabsList aria-label={g.title} activateOnFocus>
          {g.tabs.map((tab) => (
            <TabsTrigger key={tab.name} value={tab.name}>
              {tab.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {g.tabs.map((tab) => (
        <TabsContent key={tab.name} value={tab.name} className="card">
          {tab.rows.map(({ time, title, note }) => (
            <div className="meeting" key={title}>
              <span>{time}</span>
              <strong>{title}</strong>
              <p>{note}</p>
            </div>
          ))}
        </TabsContent>
      ))}
    </Tabs>
  );
}

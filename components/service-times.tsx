import { CalendarDays, Clock3, Sunrise } from "lucide-react";
import { sundayServices, weekdayServices } from "@/src/content/service-times";
import styles from "./service-times.module.css";

export function ServiceTimes() {
  return (
    <div className={styles.schedule}>
      {[
        { title: "Sundays", Icon: Sunrise, services: sundayServices },
        { title: "During the Week", Icon: CalendarDays, services: weekdayServices },
      ].map(({ title, Icon, services }) => (
        <section key={title} className={styles.card}>
          <header className={styles.heading}>
            <Icon size={25} aria-hidden="true" />
            <h3>{title}</h3>
          </header>
          {services === weekdayServices && (
            <p className={styles.note}>
              <Clock3 size={17} aria-hidden="true" />
              All gatherings start at 6:00 PM
            </p>
          )}
          <dl className={styles.list}>
            {services.map(([when, name]) => (
              <div key={name}>
                <dt>{when}</dt>
                <dd>{name}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

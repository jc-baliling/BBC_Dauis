import { EncryptedText } from "@/src/components/ui/encrypted-text";

const counts = { foreign: 86, local: 20 };

export function SupportedMissions() {
  const { foreign, local } = counts;
  const total = foreign + local;

  return (
    <section className="content-section soft-section text-center">
      <div className="container">
        <h2><EncryptedText text="Supported Missions" charset="ABCDEFGHIJKLMNOPQRSTUVWXYZ" /></h2>
        <dl className="mt-9 grid grid-cols-3 divide-x divide-brand-sky">
          {[
            { label: "Foreign", count: foreign },
            { label: "Local", count: local },
            { label: "Total Missionaries", count: total },
          ].map(({ label, count }) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-3 px-1">
              <dt className="text-xs font-semibold text-light-on-surface-variant sm:text-lg">{label}</dt>
              <dd className="text-4xl font-bold tabular-nums text-brand-navy sm:text-6xl">
                <EncryptedText text={String(count)} charset="0123456789" revealDelayMs={220} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

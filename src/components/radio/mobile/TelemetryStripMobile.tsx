import { station } from "@/src/content/radio";
import { EncryptedText } from "../../ui/encrypted-text";
export function TelemetryStripMobile() {
  return (
    <div className="mobile-signal lg:hidden">
      <div className="ar-wrap grid grid-cols-2 gap-4">
        {[
          [station.frequency, "Bohol Signal"],
          ["24 / 7", "Online Stream"],
        ].map(([text, label]) => (
          <div key={label}>
            <strong>
              <EncryptedText
                text={text}
                charset="·:/+×="
                encryptedClassName="ar-scramble"
              />
            </strong>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

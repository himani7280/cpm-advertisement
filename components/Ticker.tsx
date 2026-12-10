import { Marquee } from "./Motion";
import { SERVICES, getVariant } from "@/data/data";

/* Amber scrolling strip. */
export function Ticker({ variant }: { variant: string }) {
  const { source } = getVariant("ticker", variant);
  const items = source === "services" ? SERVICES.map((s) => s.title) : [];
  return (
    <div className="relative border-y-4 border-(--color-char) bg-(--color-amber) py-4 text-(--color-char)">
      <Marquee items={items} />
    </div>
  );
}

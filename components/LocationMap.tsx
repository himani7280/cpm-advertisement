import { SITE, getVariant } from "@/data/data";

/* Full-width map with a soft brand-blue wash. */
export function LocationMap({ variant }: { variant: string }) {
  const { title } = getVariant("locationMap", variant);
  return (
    <div className="relative h-64 w-full overflow-hidden border-y-4 border-(--color-char) bg-(--color-paper) sm:h-80 lg:h-[26rem]">
      <iframe title={title} loading="lazy" className="block size-full border-0 saturate-[.6]" src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} />
      <div className="pointer-events-none absolute inset-0 bg-(--color-brand)/15 mix-blend-multiply" />
    </div>
  );
}

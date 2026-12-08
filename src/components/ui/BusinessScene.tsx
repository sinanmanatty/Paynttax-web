/**
 * One real PAYNTTAX screen for each business type.
 * Captured from demo companies, so every name, number and price is made up.
 */
const SCREENS: Record<string, { file: string; width: number; height: number; alt: string }> = {
  supermarket: { file: 'supermarket', width: 1426, height: 711, alt: 'PAYNTTAX counter billing screen with grocery items and a bill' },
  hypermarket: { file: 'hypermarket', width: 1386, height: 655, alt: 'PAYNTTAX list of units by serial number and IMEI' },
  restaurant: { file: 'restaurant', width: 1482, height: 643, alt: 'PAYNTTAX restaurant POS with a dine-in order' },
  cafe: { file: 'cafe', width: 1482, height: 643, alt: 'PAYNTTAX cafe POS with a takeaway order' },
  laundry: { file: 'laundry', width: 1386, height: 635, alt: 'PAYNTTAX laundry orders with one order ready for pickup' },
  services: { file: 'services', width: 1386, height: 583, alt: 'PAYNTTAX quotation with two item lines' },
};

export function BusinessScene({ id, className }: { id: string; className?: string }) {
  const screen = SCREENS[id];
  if (!screen) return null;
  const src = `/shots/business/${screen.file}.webp`;
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/10">
        <span aria-hidden="true" className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <img
          src={src}
          alt={screen.alt}
          width={screen.width}
          height={screen.height}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
    </figure>
  );
}

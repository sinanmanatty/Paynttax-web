import { cn } from '@/lib/utils';

type ShotProps = { src: string | null; label: string; className?: string };

function Placeholder({ label }: { label: string }) {
  return (
    <div className="h-full w-full bg-slate-50 p-3 flex flex-col gap-2">
      <div className="flex gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-5 flex-1 rounded bg-brand-600/90" />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 flex-1">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="rounded-md border border-slate-200 bg-white p-2 flex flex-col gap-1.5">
            <div className="h-2 w-1/2 rounded bg-slate-200" />
            <div className="h-3 w-3/4 rounded bg-slate-300" />
            <div className="mt-auto h-6 rounded bg-brand-50" />
          </div>
        ))}
      </div>
      <p className="text-[10px] text-center text-slate-400 font-medium">Screenshot: {label}</p>
    </div>
  );
}

export function BrowserFrame({ src, label, className }: ShotProps) {
  return (
    <div className={cn('rounded-xl bg-white shadow-2xl ring-1 ring-black/10 overflow-hidden', className)}>
      <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-2 border-b border-slate-200">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </div>
      <div className="aspect-[16/10] w-full">
        {src ? <img src={src} alt={label} className="h-full w-full object-cover object-top" /> : <Placeholder label={label} />}
      </div>
    </div>
  );
}

export function PhoneFrame({ src, label, className }: ShotProps) {
  return (
    <div className={cn('rounded-[1.75rem] bg-slate-900 p-1.5 shadow-2xl ring-1 ring-black/20', className)}>
      <div className="aspect-[9/19] w-full overflow-hidden rounded-[1.4rem] bg-white">
        {src ? <img src={src} alt={label} className="h-full w-full object-cover object-top" /> : <Placeholder label={label} />}
      </div>
    </div>
  );
}

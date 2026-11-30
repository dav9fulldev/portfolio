import { ArrowLeft, ArrowRight } from "lucide-react";

type NavProps = {
  names: string[];
  active: number;
  goTo: (i: number) => void;
  labels: { goTo: string; prev: string; next: string };
};

/** Points, compteur et flèches : affichés sur téléphone uniquement. */
export function CarouselNav({ names, active, goTo, labels }: NavProps) {
  const n = names.length;
  const btn =
    "grid h-11 w-11 place-items-center rounded-full border border-line-strong text-paper transition-colors disabled:opacity-35";
  return (
    <div className="mt-5 flex items-center justify-between md:hidden">
      <div className="-ml-2 flex items-center">
        {names.map((name, i) => (
          <button
            key={name}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`${labels.goTo} : ${name}`}
            aria-current={active === i}
            className="grid h-6 min-w-6 place-items-center"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${active === i ? "w-6 bg-gold" : "w-1.5 bg-line-strong"}`}
            />
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="mr-1 font-mono text-[0.74rem] text-mute">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={labels.prev} className={btn}>
          <ArrowLeft size={16} />
        </button>
        <button type="button" onClick={() => goTo(active + 1)} disabled={active === n - 1} aria-label={labels.next} className={btn}>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

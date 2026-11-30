import { useCallback, useRef, useState } from "react";

/** Classes de la piste : carrousel horizontal sur téléphone, à compléter par la mise en page md+. */
export const TRACK =
  "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-1 pt-1 [scrollbar-width:none] md:mx-0 md:snap-none md:p-0 [&::-webkit-scrollbar]:hidden";
/** Classes d'une diapositive sur téléphone. */
export const SLIDE = "w-[86%] shrink-0 snap-start md:w-auto";

/** Suit la diapositive visible d'une piste défilante et permet d'y naviguer. */
export function useCarousel<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(0);

  const step = () => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    return el && first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : 0;
  };
  const onScroll = useCallback(() => {
    const el = ref.current;
    const s = step();
    if (!el || !s) return;
    setActive(Math.max(0, Math.min(Math.round(el.scrollLeft / s), el.children.length - 1)));
  }, []);
  const goTo = useCallback((i: number) => {
    ref.current?.scrollTo({ left: i * step(), behavior: "smooth" });
  }, []);

  return { ref, active, onScroll, goTo };
}

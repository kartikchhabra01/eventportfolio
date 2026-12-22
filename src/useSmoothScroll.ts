import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Keep touch input, dialog scrolling and reduced-motion navigation native.
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: Lenis | undefined;
    function configure() {
      scroll?.destroy();
      scroll = reduced.matches ? undefined : new Lenis({ autoRaf: true, lerp: .14 });
    }
    function followSection(event: MouseEvent) {
      if (!scroll || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.hash.startsWith("#/")) return;
      const section = document.getElementById(link.hash.slice(1));
      if (!section) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      const top = section.getBoundingClientRect().top;
      // Skip the pinned photo track when navigating across it in either direction.
      const track = document.querySelector("#album.track")?.getBoundingClientRect();
      const skipAlbum = track && (top > 68
        ? track.top < top && track.bottom > innerHeight
        : track.top < 68 && track.bottom > top);
      scroll.scrollTo(section, {
        immediate: !!skipAlbum,
        duration: Math.min(.8, .45 + Math.abs(top) / 8500),
        easing: t => t * t * (3 - 2 * t),
        onComplete: () => {
          section.tabIndex = -1;
          section.focus({ preventScroll: true });
        },
      });
    }
    configure();
    reduced.addEventListener("change", configure);
    document.addEventListener("click", followSection);
    return () => {
      scroll?.destroy();
      reduced.removeEventListener("change", configure);
      document.removeEventListener("click", followSection);
    };
  }, [enabled]);
}

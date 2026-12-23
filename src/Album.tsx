import { useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Expand, Layers, LayoutGrid, Play } from "lucide-react";
import { gallery, imageUrl, number } from "./portfolio";
import { FrameImage, type Selection } from "./Viewer";

const last = gallery.length - 1;
type View = (selection: Selection) => void;
const category = (shot: typeof gallery[number]) => shot.event.slug.startsWith("grafest/") ? 'GRAFEST' : shot.event.title;
const categories = ['All', ...new Set(gallery.map(category))];

function Grid({view}: {view: View}) {
  const [filter, setFilter] = useState("All");
  const items = gallery.filter(item => filter === "All" || category(item) === filter);
  return <>
    <div className="filters" role="group" aria-label="Filter album">
      {categories.map(name => <button key={name} aria-pressed={name === filter}
        onClick={() => setFilter(name)}>{name}</button>)}
    </div>
    <div className="grid" key={filter}>
      {items.map((item, index) => <button className={item.landscape ? "tile landscape" : "tile"} key={item.file}
        onClick={() => view({ items, start: index })} aria-label={'View ' + item.caption}>
        <FrameImage item={item} small />
        {item.video && <span className="clip mono"><Play size={12} fill="currentColor" /> Video</span>}
        <span className="caption"><span>{item.caption}</span><Expand size={18} /></span>
      </button>)}
    </div>
  </>;
}

function Shuffle({view, showGrid}: {view: View; showGrid: () => void}) {
  const pin = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [startAt, setStartAt] = useState(0);
  const item = gallery[current];
  function geometry() {
    const panel = pin.current!;
    const track = panel.parentElement!;
    const travel = track.offsetHeight - panel.offsetHeight;
    const start = track.getBoundingClientRect().top + window.scrollY - 68;
    return { start, travel };
  }
  function jump(i: number) {
    const {start, travel} = geometry();
    window.scrollTo({ top: start + travel * i / last, behavior: "instant" });
  }

  useLayoutEffect(() => {
    let request = 0;
    let previous = -1;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let target = 0;
    let settle = 0;
    let lastTime = 0;
    function draw(now: number) {
      request = 0;
      const distance = target - previous;
      if (!distance) return;
      const ease = 1 - Math.exp(-Math.min(now - lastTime, 32) / 54);
      lastTime = now;
      const snap = previous < 0 || Math.abs(distance) > 2 || Math.abs(distance) < .003 || !motion.matches;
      const progress = snap ? target : previous + distance * ease;
      previous = progress;
      if (!snap) request = requestAnimationFrame(draw);
      // A brief pause at the start and end of each step keeps the print readable.
      const step = Math.floor(progress);
      const t = Math.max(0, Math.min(1, (progress - step - .15) / .76));
      const phase = t * t * (3 - 2 * t);
      setCurrent(step + (phase > .52 ? 1 : 0));
      setStartAt(step);
      const cards = deck.current!.children;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i] as HTMLElement;
        const depth = i - step - phase;
        const side = i % 2 ? -1 : 1;
        card.hidden = depth <= -1 || depth >= 4;
        if (card.hidden) continue;
        const lift = Math.max(0, -depth);
        const behind = Math.max(0, depth);
        const x = side * (lift * 90 + behind * 4);
        const y = -lift * 66 + behind * 1.5;
        const tilt = side * (1.8 + behind * 4 + lift * 30);
        card.style.transform = 'translate3d(' + x + '%, ' + y + '%, 0) rotate(' + tilt + 'deg) scale(' + (1 - behind * .055) + ')';
        card.style.opacity = String(Math.min(1, 4 - depth, (1 - lift) * 2));
      }
    }
    // Let the nearest print settle when scrolling stops, without moving the page.
    function queue() {
      const { start, travel } = geometry();
      target = last * Math.min(1, Math.max(0, (window.scrollY - start) / travel));
      if (!request) request = requestAnimationFrame(draw);
      clearTimeout(settle);
      if (target > 0 && target < last) {
        settle = window.setTimeout(() => {
          target = Math.round(target);
          if (!request) request = requestAnimationFrame(draw);
        }, 135);
      }
    }
    const resize = new ResizeObserver(queue);
    resize.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      clearTimeout(settle);
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(request);
    };
  }, []);

  return <div ref={pin} className="pin">
    <div className="wrap shuffle">
      <div className="album-head">
        <p className="section-id mono"><span>02</span> Photo &amp; video</p>
        <h2>Album<i /></h2>
        <button className="switch" onClick={showGrid}><LayoutGrid size={16} /> Grid view</button>
      </div>
      <div ref={deck} className="deck">
        {gallery.map((shot, i) => <button key={shot.file} className={'print' + (shot.landscape ? ' wide' : '')}
          tabIndex={i === current ? 0 : -1} aria-hidden={i !== current} aria-label={'Open ' + shot.caption}
          style={{zIndex: last - i, pointerEvents: i === current ? 'auto' : 'none'}}
          onClick={() => view({items: gallery, start: i})}>
          {i >= startAt - 2 && i <= startAt + 5 && <FrameImage item={shot} small />}
          {shot.video && <span className="clip mono"><Play size={14} fill="currentColor" /> Video</span>}
          <span className="print-label mono"><span>{shot.event.title}</span><Expand size={15} /></span>
        </button>)}
      </div>
      <div className="album-info">
        <div className="album-counter mono"><span>{number(current + 1)} / {number(last + 1)}</span>
          <div><i style={{transform: 'scaleX(' + ((current + 1) / (last + 1)) + ')'}} /></div>
        </div>
        <h3>{item.caption}</h3>
        <p>{item.event.context}</p>
        <div className="album-arrows">
          <button className="circle" disabled={!current} aria-label="Previous card" onClick={() => jump(current - 1)}><ArrowLeft /></button>
          <button className="circle" disabled={current === last} aria-label="Next card" onClick={() => jump(current + 1)}><ArrowRight /></button>
          <a href="#about" className="mono">Skip album <ArrowDown size={15} /></a>
        </div>
      </div>
      <div className="scroll-note mono"><ArrowDown size={16} /> Scroll to shuffle</div>
    </div>
  </div>;
}

export default function Album({view}: {view: View}) {
  const [grid, setGrid] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const section = useRef<HTMLElement>(null);
  const switching = useRef(false);
  function toggle() {
    switching.current = true;
    setGrid(!grid);
  }
  useLayoutEffect(() => {
    if (switching.current) {
      section.current!.scrollIntoView({behavior: 'instant'});
      section.current!.querySelector<HTMLButtonElement>(".switch")?.focus({preventScroll: true});
    }
  }, [grid]);
  return <section id="album" ref={section} className={grid ? 'block' : 'track'}
    style={grid ? undefined : {height: 'calc(100svh - 68px + ' + last + ' * clamp(150px, 24svh, 270px))'}}>
    <span id="gallery" />
    <div className="album-backdrop" aria-hidden="true">
      <img src={imageUrl("grafest/deck")} alt="" loading="lazy" />
    </div>
    {grid ? <div className="wrap">
      <div className="section-head">
        <div><p className="section-id mono"><span>02</span> Photo &amp; video</p><h2>Album<i /></h2></div>
        <button className="switch" onClick={toggle}><Layers size={16} /> Shuffle view</button>
      </div>
      <Grid view={view} />
    </div> : <Shuffle view={view} showGrid={toggle} />}
  </section>;
}

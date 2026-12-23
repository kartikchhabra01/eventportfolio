import type { PointerEvent } from "react";
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Expand, FolderOpen, Play, X } from "lucide-react";
import { editions, frames, imageUrl, projects, type Production } from "./portfolio";
import { FrameImage, Overlay, type Selection } from "./Viewer";

function GrafestLogo() {
  return <img className="grafest-logo" src={imageUrl("grafest/logo")} alt="GRAFEST" loading="lazy" />;
}

function movePhoto(e: PointerEvent<HTMLAnchorElement>) {
  if (e.pointerType !== "mouse" || !matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  const card = e.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--x", String((e.clientX - box.left) / box.width - .5));
  card.style.setProperty("--y", String((e.clientY - box.top) / box.height - .5));
}

function Poster({ event, edition = false }: { event: Production; edition?: boolean }) {
  const cover = event.cover ?? [event.media[0]];
  return <a href={'#/' + event.slug} className={edition ? 'poster edition' : 'poster reveal'}
    onPointerMove={movePhoto}>
    <div className={event.cover ? "cover artist-pair" : "cover"}>
      {cover.map(frame => (
        <div className="cover-panel" key={frame.file}>
          <FrameImage item={{ ...frame, event, file: event.slug + '/' + frame.file, focus: event.coverFocus ?? frame.focus }} small />
        </div>
      ))}
    </div>
    <div className="poster-label">
      <div>
        <h3>{edition ? event.context + ' ’' + event.title.slice(-2) : event.title}</h3>
        <p>{event.subtitle}</p>
      </div>
      <span className="circle"><ArrowUpRight /></span>
    </div>
  </a>;
}

export function Events() {
  return <section id="events">
    <div className="wrap festival-feature">
      <div className="section-head reveal">
        <div>
          <p className="section-id mono"><span>01</span>Event management</p>
          <h2>Selected events</h2>
        </div>
        <ArrowDownRight className="sweep" strokeWidth={1.35} />
      </div>
      <a className="festival reveal" href="#/grafest" aria-label="Explore GRAFEST, three editions">
        <div className="festival-copy">
          <p className="mono">Graphic Era University <span>/</span> Annual fest</p>
          <GrafestLogo />
          <span className="folder-link"><FolderOpen /> Explore 3 editions <ArrowUpRight /></span>
          <span className="festival-role"><strong>Role:</strong> Production &amp; Stage Tech Team</span>
        </div>
        <div className="strips" aria-hidden="true">
          {["2026-dehradun/talwiinder", "2026-dehradun/nucleya-live", "2026-bhimtal/jasmine-live"].map(file =>
            <div key={file}><img src={imageUrl('grafest/' + file)} loading="lazy" alt="" /></div>)}
        </div>
      </a>
    </div>
    <div className="other-events">
      <div className="wrap posters">
        {projects.map(event => <Poster key={event.slug} event={event} />)}
      </div>
      <p className="events-outro wrap">And many more<span>…</span></p>
    </div>
  </section>;
}

type View = (selection: Selection) => void;

function Collection() {
  return <>
    <img className="collection-backdrop" src={imageUrl("grafest/deck")} alt="" />
    <div className="collection-head">
      <h2><GrafestLogo /></h2>
      <p>Graphic Era University’s annual festival<br />Dehradun &amp; Bhimtal · 2025–2026</p>
    </div>
    <div className="editions">
      {editions.map(event => <Poster key={event.slug} event={event} edition />)}
    </div>
  </>;
}

function ProductionPage({ event, view }: { event: Production; view: View }) {
  const items = frames(event);
  const feature = items.findIndex(item => item.file.endsWith('/nucleya-live'));
  const oc = event.slug === 'organising-committee';
  const open = (start: number) => view({ items, start });
  return <>
    <div className="case-layout">
      <div className={'lead-photo' + (feature >= 0 ? ' with-poster' : '')}>
        <button className="case-photo" onClick={() => open(0)} aria-label={'Open ' + items[0].caption}>
          <FrameImage item={items[0]} />
          <span className="zoom"><Expand size={18} /></span>
        </button>
        {feature >= 0 && <button className="tour-poster" onClick={() => open(feature)} aria-label="Open Nucleya live photo">
          <FrameImage item={items[feature]} />
        </button>}
      </div>
      <div className="case-text">
        {oc && <img className="oc-logo" src={imageUrl(event.slug + '/logo')} alt="The Organising Committee logo" />}
        <p className="mono">{event.context} &nbsp; / &nbsp; {event.when}</p>
        <h2>{event.title}<i /></h2>
        <h3>{event.subtitle}</h3>
        <p>{event.story}</p>
        {items.length > 1 && <a href="#photos" className="more mono" onClick={e => {
          e.preventDefault();
          document.getElementById("photos")?.scrollIntoView({block: "start"});
        }}>View photos <ArrowDownRight size={18} /></a>}
      </div>
    </div>
    {items.length > 1 && <div id="photos" className="case-media">
      {items.map((item, i) => <button key={item.file} onClick={() => open(i)}>
        <div className={item.landscape ? "still landscape" : "still"}>
          <FrameImage item={item} small />
          <span className="zoom">{item.video ? <Play size={18} /> : <Expand size={18} />}</span>
        </div>
        <span>{item.caption}</span>
      </button>)}
    </div>}
  </>;
}

export function ProjectPage({ slug, view }: { slug: string; view: View }) {
  const event = [...editions, ...projects].find(item => item.slug === slug);
  if (!event && slug !== 'grafest') return null;
  const nested = slug.startsWith('grafest/');
  const close = () => { location.hash = 'events'; };
  return <Overlay variant="detail" label={event ? event.title + ' ' + event.context : 'GRAFEST editions'} close={close}>
    <article>
      <div className="detail-top">
        <a className="mono" href={nested ? "#/grafest" : "#events"}>
          <ArrowLeft size={18} /> {nested ? "All editions" : "All events"}
        </a>
        <button aria-label="Close project" onClick={close}><X size={23} /></button>
      </div>
      {event ? <ProductionPage event={event} view={view} /> : <Collection />}
    </article>
  </Overlay>;
}

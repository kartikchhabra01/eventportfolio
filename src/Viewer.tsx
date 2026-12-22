import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { imageUrl, mediaUrl, number, type Shot } from "./portfolio";

export function Overlay({ children, label, close, variant }: {
  children: ReactNode; label: string; close: () => void; variant: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return <dialog className={variant} ref={ref} aria-label={label} onCancel={e => {
    e.preventDefault();
    close();
  }} onClick={e => { if (e.target === ref.current) close(); }}>
    {children}
  </dialog>;
}

export function FrameImage({ item, small = false }: { item: Shot; small?: boolean }) {
  return <img className="frame" src={imageUrl(item.file, small || !!item.video)}
    alt={item.alt} style={{ objectPosition: item.focus }} loading="lazy" />;
}

export type Selection = { items: Shot[]; start: number };

export default function Viewer({ items, start, close }: Selection & { close: () => void }) {
  const [index, setIndex] = useState(start);
  const touch = useRef(0);
  const item = items[index];

  function go(i: number) {
    setIndex((i + items.length) % items.length);
  }

  useEffect(() => {
    const next = items[(index + 1) % items.length];
    new Image().src = imageUrl(next.file, !!next.video);
  }, [items, index]);

  return <Overlay variant="viewer" close={close} label="Album viewer">
    <div className="viewer-body"
      onKeyDown={e => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
      }}>
      <div className="viewer-back" style={{ backgroundImage: 'url(' + imageUrl(item.file, true) + ')' }} />
      <div className="viewer-tools">
        <span className="mono">Album &nbsp; {number(index + 1)} / {number(items.length)}</span>
        <button className="circle" onClick={close} aria-label="Close viewer"><X /></button>
      </div>
      <div className="screen" onTouchStart={e => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 55) go(index + (dx < 0 ? 1 : -1));
        }}>
        <div key={item.file} className="projection">
          {item.video
            ? <video loop muted playsInline autoPlay controls
              preload="metadata" aria-label={item.alt} poster={imageUrl(item.file, true)} src={mediaUrl('events/' + item.video)} />
            : <img src={imageUrl(item.file)} alt={item.alt} />}
        </div>
      </div>
      <div className="viewer-info">
        <div aria-live="polite">
          <p className="mono">{item.event.title} / {item.event.context}</p>
          <h3>{item.caption}</h3>
        </div>
        {items.length > 1 && <div className="controls">
          <button className="circle" aria-label="Previous" onClick={() => go(index - 1)}><ArrowLeft /></button>
          <button className="circle" aria-label="Next" onClick={() => go(index + 1)}><ArrowRight /></button>
        </div>}
      </div>
    </div>
  </Overlay>;
}

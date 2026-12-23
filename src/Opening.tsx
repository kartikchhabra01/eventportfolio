import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import { mediaUrl } from './portfolio';

function StagePortrait() {
  const portrait = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = portrait.current!;
    const section = el.parentElement!;
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = el.getBoundingClientRect();
      el.style.setProperty('--light-x', event.clientX - box.left + 'px');
      el.style.setProperty('--light-y', event.clientY - box.top + 'px');
    };
    const reset = () => {
      el.style.removeProperty('--light-x');
      el.style.removeProperty('--light-y');
    };
    section.addEventListener('pointermove', follow);
    section.addEventListener('pointerleave', reset);
    return () => {
      section.removeEventListener('pointermove', follow);
      section.removeEventListener('pointerleave', reset);
    };
  }, []);

  return <div ref={portrait} className="portrait">
    <img src={mediaUrl('portrait.jpg')} alt="Kartik Chhabra in profile" fetchPriority="high" />
    <img className="stage-light" src={mediaUrl('portrait-red.jpg')} alt="" />
  </div>;
}

const sections = ['Home', 'Events', 'Album', 'About', 'Contact'];

export function Navigation() {
  const [active, setActive] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(s => document.getElementById(s.toLowerCase())!);
    function update() {
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5;
      const index = targets.filter(s => s.getBoundingClientRect().top <= window.innerHeight * 0.33).length;
      setActive(end ? 'Contact' : sections[Math.max(0, index - 1)]);
      setScrolled(window.scrollY > 50);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, [menu]);

  return <header ref={header} className={'header' + (scrolled ? ' solid' : '') + (menu ? ' expanded' : '')}>
    <div className="header-inner wrap">
      <a className="brand" href="#home" aria-label="Kartik Chhabra home" onClick={() => setMenu(false)}>
        <img width="74" height="42" src={mediaUrl('kc.svg')} alt="" />
      </a>
      <nav id="navigation" aria-label="Main navigation">
        {sections.slice(0, 4).map(name => <a key={name} href={'#' + name.toLowerCase()}
          aria-current={active === name ? 'location' : undefined} onClick={() => setMenu(false)}>{name}</a>)}
      </nav>
      <a className="talk" href="#contact" onClick={() => setMenu(false)}>Let’s talk <ArrowUpRight size={17} strokeWidth={2.2} /></a>
      <button ref={toggle} className="mobile-menu" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}
        aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
    </div>
  </header>;
}

export function Meter() {
  return <span className="meter" aria-hidden="true">{[10, 19, 27, 13, 22, 8, 15].map((height, i) =>
    <i key={height} style={{ height, animationDelay: -i * 0.24 + 's' }} />)}</span>;
}

export function Opening() {
  const [phone] = useState(() => matchMedia('(max-width: 720px), (pointer: coarse) and (max-height: 500px) and (max-width: 960px)'));
  const [mobile, setMobile] = useState(phone.matches);
  useEffect(() => {
    const update = () => setMobile(phone.matches);
    phone.addEventListener('change', update);
    return () => phone.removeEventListener('change', update);
  }, [phone]);

  return <section id="home" className={mobile ? 'opening mobile-hero' : 'opening'} aria-label="Introduction">
    {!mobile && <><StagePortrait /><div className="shade" /></>}
    <div className="wrap intro">
      <div className="identity">
        <h1>Hi, I’m <span>Kartik Chhabra</span></h1>
        <p className="mono"><Meter />Event management &amp; production</p>
      </div>
      <a className="explore mono" href="#events"><span><ArrowDown size={19} /></span>Scroll to explore</a>
    </div>
  </section>;
}

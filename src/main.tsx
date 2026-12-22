import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUp, ArrowUpRight, Check, Copy, Plus } from "lucide-react";
import { contact, imageUrl, roles } from "./portfolio";
import { Navigation, Opening, Meter } from "./Opening";
import { useSmoothScroll } from "./useSmoothScroll";
import { Events, ProjectPage } from "./Events";
import Album from "./Album";
import Viewer, { type Selection } from "./Viewer";
import "./styles.css";

function Label({ id, children }: { id: string; children: string }) {
  return <p className="section-id mono"><span>{id}</span>{children}</p>;
}

function About() {
  const [role, setRole] = useState(0);
  return <section className="wrap block about" id="about">
    <div className="about-photo reveal">
      <img src={imageUrl("grafest/2025/kartik")} alt="Kartik beside the GRAFEST screen in Dehradun" loading="lazy" />
      <p className="mono"><span>Grafest / Dehradun</span><span>2025</span></p>
    </div>
    <div className="about-copy reveal">
      <Label id="03">About me</Label>
      <h2>Behind <span>the show</span></h2>
      <p>I’m Kartik Chhabra. I organise live events at Graphic Era University, welcome artists backstage and sometimes play the DJ set myself.</p>
      <p>I study computer science, but my favourite place to see a system at work is the side of a stage. One cue comes through, the lights change, and a whole crew moves together.</p>
      <div className="roles">
        {roles.map(([title, description], index) => <div key={title}>
          <h3>
            <button aria-expanded={role === index} aria-controls={'role-' + index}
              onClick={() => setRole(role === index ? -1 : index)}>{title}<Plus size={21} /></button>
          </h3>
          <div className="role-body" id={'role-' + index} aria-hidden={role !== index}>
            <div><p>{description}</p></div>
          </div>
        </div>)}
      </div>
    </div>
  </section>;
}

function Contact() {
  const [status, setStatus] = useState('');
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(''), 2800);
    return () => window.clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus("Copied");
    } catch {
      if (link.current) window.getSelection()?.selectAllChildren(link.current);
      setStatus("Email selected");
    }
  }
  return <footer id="contact">
    <div className="wrap">
      <div className="footer-top">
        <Label id="04">Contact</Label>
        <Meter />
      </div>
      <h2><a href={'mailto:' + contact.email}>Let’s talk <ArrowUpRight strokeWidth={1.55} /></a></h2>
      <div className="contact-row">
        <div className="email">
          <a ref={link} href={'mailto:' + contact.email}>{contact.email}</a>
          <button aria-label="Copy email address" onClick={copy}>
            {status === "Copied" ? <Check size={18} /> : <Copy size={18} />}
            <span role="status" className="mono">{status}</span>
          </button>
        </div>
        <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={20} /></a>
      </div>
      <div className="end mono">
        <span>© {new Date().getFullYear()} Kartik Chhabra</span>
        <a href="#home">Back to top <ArrowUp size={16} /></a>
      </div>
    </div>
  </footer>;
}

function Portfolio() {
  const [viewer, setViewer] = useState<Selection | null>(null);
  const [hash, setHash] = useState(location.hash);
  useSmoothScroll(!viewer && !hash.startsWith("#/"));
  useLayoutEffect(() => {
    // React can mount after the browser has tried to resolve a fragment link.
    const target = document.getElementById(location.hash.slice(1));
    if (!target || window.scrollY) return;
    target.scrollIntoView({ behavior: "instant" });
    const initialY = window.scrollY;
    document.fonts.ready.then(() => {
      if (window.scrollY === initialY && location.hash === '#' + target.id) {
        target.scrollIntoView({ behavior: "instant" });
      }
    });
  }, []);
  useEffect(() => {
    function navigate() {
      setViewer(null);
      setHash(location.hash);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('entered');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -5%' });
    document.querySelectorAll('.reveal').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return <>
    <a className="skip" href="#events">Skip to events</a>
    <Navigation />
    <main>
      <Opening />
      <Events />
      <Album view={setViewer} />
      <About />
    </main>
    <Contact />
    {hash.startsWith("#/") && <ProjectPage key={hash} slug={hash.slice(2)} view={setViewer} />}
    {viewer && <Viewer {...viewer} close={() => setViewer(null)} />}
  </>;
}

createRoot(document.getElementById("root")!).render(<Portfolio />);

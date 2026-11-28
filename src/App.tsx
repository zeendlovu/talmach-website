import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence, MotionConfig, animate, motion, useInView, useMotionValue,
  useScroll, useSpring, useTransform,
} from "framer-motion";
import { clients, contact, fleet, leaders, projects, services, stats, team, values } from "./data";

const usd = (n: number) => "US$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => v.toFixed(decimals) + suffix);
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, to, { duration: 1.8, ease: "easeOut" });
    return () => c.stop();
  }, [inView, mv, to]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const links = ["About", "Services", "Fleet", "Projects", "Team", "Contact"];
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="logo"><span>Tal</span>mach<small>Civils</small></a>
        <nav>{links.map((l) => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}</nav>
        <a className="btn sm" href="#contact">Get a quote</a>
      </div>
      <motion.div className="progress" style={{ scaleX }} />
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const shapeY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const lines = ["We move earth.", "We build", "Zimbabwe."];
  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero-shape" style={{ y: shapeY }} />
      <div className="wrap hero-in">
        <motion.div style={{ y: textY }}>
          <h1>
            {lines.map((l, i) => (
              <span className="mask" key={l}>
                <motion.span initial={{ y: "110%" }} animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.14, ease: [0.2, 0.8, 0.2, 1] }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            Civil engineering, building construction, earth moving and plant hire for councils, government, mines and private developers.
          </motion.p>
          <motion.div className="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
            <a className="btn" href="#projects">See our projects</a>
            <a className="btn ghost" href="#contact">Request a quote</a>
          </motion.div>
        </motion.div>
      </div>
      <div className="road" aria-hidden>
        <motion.div className="dashes" animate={{ backgroundPositionX: ["0px", "-160px"] }}
          transition={{ duration: 2.2, ease: "linear", repeat: Infinity }} />
      </div>
    </section>
  );
}

function Marquee() {
  const words = services.map((s) => s.name).concat("Earth moving", "Plant hire");
  return (
    <div className="hazard">
      <motion.div className="marquee" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 28, ease: "linear", repeat: Infinity }}>
        {[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}
      </motion.div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="light">
      <div className="wrap grid2">
        <Reveal>
          <h2>Started with a few machines. Now a full civils contractor.</h2>
          <p>Talmach Earth Moving and Plant Hire was established in July 2016 with a small range of hire equipment. With the support of our partners we added civil engineering, building construction and land development.</p>
          <p>Our vision is to be the leading civil engineering, building construction, land development and plant hire organisation in Africa.</p>
          <div className="badges">
            <span>Registered and affiliated:</span>
            {["ZBCA", "NEC", "NSSA", "ZIMRA"].map((b) => <b key={b}>{b}</b>)}
          </div>
        </Reveal>
        <div className="stats">
          {stats.map((s) => (
            <Reveal key={s.label} className="stat">
              <strong><Counter to={s.to} decimals={s.decimals} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [id, setId] = useState(services[0].id);
  const s = services.find((x) => x.id === id)!;
  return (
    <section id="services">
      <div className="wrap">
        <Reveal><h2>What we build</h2></Reveal>
        <div className="tabs">
          <div className="tab-list" role="tablist">
            {services.map((x) => (
              <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)} className={x.id === id ? "on" : ""}>
                {x.id === id && <motion.i layoutId="tab-bar" className="tab-bar" />}
                <span>{x.name}</span>
              </button>
            ))}
          </div>
          <div className="tab-body">
            <AnimatePresence mode="wait">
              <motion.div key={s.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
                <h3>{s.name}</h3>
                <p>{s.blurb}</p>
                <ul>
                  {s.items.map((it, i) => (
                    <motion.li key={it} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05 * i }}>{it}</motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fleet() {
  const max = Math.max(...fleet.map((f) => f.n));
  return (
    <section id="fleet" className="light">
      <div className="wrap grid2">
        <Reveal>
          <h2>Our plant and vehicles</h2>
          <p>25 machines and vehicles, available for our own contracts and for hire. Bars show quantity in the fleet.</p>
        </Reveal>
        <div className="bars">
          {fleet.map((f, i) => (
            <div className="bar-row" key={f.name}>
              <span>{f.name}</span>
              <div className="bar-track">
                <motion.div className="bar" initial={{ width: 0 }} whileInView={{ width: `${(f.n / max) * 100}%` }}
                  viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }} />
              </div>
              <b>{f.n}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [f, setF] = useState<"All" | "Completed" | "Ongoing">("All");
  const list = projects.filter((p) => f === "All" || p.status === f);
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal><h2>Projects</h2></Reveal>
        <div className="filters">
          {(["All", "Ongoing", "Completed"] as const).map((x) => (
            <button key={x} className={f === x ? "on" : ""} onClick={() => setF(x)}>{x}</button>
          ))}
        </div>
        <motion.div layout className="cards">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article layout key={p.name} className="card" initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <span className={`tag ${p.status.toLowerCase()}`}>{p.status} {p.year}</span>
                <h3>{p.name}</h3>
                <p>{p.client}</p>
                <strong>{usd(p.value)}</strong>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="note">Project values are as supplied by the company.</p>
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section className="light slim">
      <div className="wrap">
        <Reveal><h2>Trusted by</h2></Reveal>
        <div className="clients">
          {clients.map((c, i) => (
            <motion.span key={c} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.06 }}>{c}</motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team">
      <div className="wrap">
        <Reveal><h2>The people behind the machines</h2></Reveal>
        <div className="leaders">
          {leaders.map((l) => (
            <Reveal key={l.name} className="leader">
              <div className="avatar big">{initials(l.name)}</div>
              <div><h3>{l.name}</h3><em>{l.role}</em><p>{l.bio}</p></div>
            </Reveal>
          ))}
        </div>
        <div className="team">
          {team.map((t) => (
            <motion.div key={t.name} className="member" whileHover={{ y: -4, backgroundColor: "#ffd22e", color: "#000" }}>
              <div className="avatar">{initials(t.name)}</div>
              <div><b>{t.name}</b><span>{t.role}</span></div>
            </motion.div>
          ))}
        </div>
        <div className="values">
          {values.map(([t, d]) => <Reveal key={t} className="value"><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`;
    window.location.href = `mailto:${contact.emails[0]}?subject=${encodeURIComponent("Quote request from " + d.get("name"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <section id="contact" className="yellow">
      <div className="wrap grid2">
        <Reveal>
          <h2>Tell us about your site</h2>
          <p>{contact.address}</p>
          {contact.phones.map((p) => <p key={p}><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></p>)}
          {contact.emails.map((m) => <p key={m}><a href={`mailto:${m}`}>{m}</a></p>)}
        </Reveal>
        <form onSubmit={submit}>
          <label>Your name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>What do you need built or hired?<textarea name="message" rows={4} required /></label>
          <motion.button className="btn dark" whileTap={{ scale: 0.96 }}>Send request</motion.button>
          <AnimatePresence>
            {sent && <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>Your email app should open with the request ready to send.</motion.p>}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav /><Hero /><Marquee /><About /><Services /><Fleet /><Projects /><Clients /><Team /><Contact />
      <footer><div className="wrap">© {new Date().getFullYear()} Talmach Earthmoving and Plant Hire (Pvt) Ltd. Highlands, Zimbabwe.</div></footer>
    </MotionConfig>
  );
}

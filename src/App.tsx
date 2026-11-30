import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence, MotionConfig, animate, motion, useInView, useMotionValue,
  useScroll, useSpring, useTransform,
} from "framer-motion";
import { clients, contact, fleet, leaders, productionManagement, projects, services, stats, supportingManagement, values, type Profile } from "./data";

const usd = (n: number) => "US$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");
const businessUnits: { name: string; logo: string; status?: string }[] = [
  { name: "Talmach Civils", logo: "/brand-units/talmach-civils.png" },
  { name: "Talmach Properties", logo: "/brand-units/talmach-properties.png" },
  { name: "Talmach AgroVentures", logo: "/brand-units/talmach-agroventures.png", status: "Coming Soon" },
  { name: "Talmach Plant and Hire", logo: "/brand-units/talmach-plant-hire.png" },
  { name: "Talmach Construction", logo: "/brand-units/talmach-construction.png" },
];

type GalleryPhoto = { src: string; alt: string; caption: string };
type GalleryCollection = { title: string; photos: GalleryPhoto[] };

const workGalleries: GalleryCollection[] = [
  {
    title: "Plant & equipment",
    photos: [
      { src: "/photos/p15_x241_1418x686.jpg", alt: "Talmach construction vehicles and plant on site", caption: "Construction fleet on site" },
      { src: "/photos/p15_x244_719x399.jpg", alt: "Talmach backhoe loader beside a tipper truck", caption: "Backhoe loader and tipper" },
      { src: "/photos/p15_x245_765x427.jpg", alt: "Road roller compacting a prepared surface", caption: "Road compaction" },
      { src: "/photos/p16_x247_1024x572.jpg", alt: "Talmach earthmoving and construction equipment lineup", caption: "Earthmoving and construction fleet" },
      { src: "/photos/p20_x353_420x409.jpg", alt: "Water bowser truck spraying a road", caption: "Water bowser in operation" },
      { src: "/photos/p20_x354_430x414.jpg", alt: "Roller compacting a gravel road", caption: "Gravel road compaction" },
      { src: "/photos_diagonal_cutouts/p05_x68_excavator_cutout_1129x1384.png", alt: "Excavator for earthmoving and excavation work", caption: "Excavator" },
    ],
  },
  {
    title: "Water & drainage",
    photos: [
      { src: "/photos/p12_x158_678x452.jpg", alt: "Large water pipe being installed in a trench", caption: "Water pipe installation" },
      { src: "/photos/p20_x353_420x409.jpg", alt: "Water bowser truck spraying a road", caption: "Water bowser supporting site works" },
      { src: "/photos/p12_x157_544x426.jpg", alt: "Stone-lined stormwater channel under construction", caption: "Stone-lined channel" },
      { src: "/photos/p21_x452_762x909.jpg", alt: "Worker constructing a stone-lined drainage channel", caption: "Drainage channel construction" },
      { src: "/photos/p21_x455_444x542.jpg", alt: "Worker finishing concrete in a drainage channel", caption: "Concrete channel works" },
    ],
  },
  {
    title: "Road construction",
    photos: [
      { src: "/photos/p20_x357_536x428.jpg", alt: "Crew paving a road with an asphalt paver", caption: "Asphalt paving" },
      { src: "/photos/p12_x159_527x433.jpg", alt: "Newly surfaced road in a residential area", caption: "Completed road surfacing" },
      { src: "/photos/p20_x351_607x871.jpg", alt: "Road with fresh centre markings", caption: "Road marking" },
      { src: "/photos/p20_x352_780x1044.jpg", alt: "Road construction in progress", caption: "Road construction" },
      { src: "/photos/p15_x245_765x427.jpg", alt: "Roller compacting a prepared road surface", caption: "Road compaction" },
      { src: "/photos_diagonal_cutouts/p07_x122_2000x878.png", alt: "Road paving crew and asphalt paver", caption: "Paving crew" },
      { src: "/photos_diagonal_cutouts/p23_x484_2000x687.png", alt: "Wide view of a road construction site", caption: "Roadworks" },
    ],
  },
  {
    title: "Stormwater drainage",
    photos: [
      { src: "/photos/p12_x157_544x426.jpg", alt: "Stone-lined stormwater channel under construction", caption: "Stone pitching" },
      { src: "/photos/p21_x452_762x909.jpg", alt: "Worker constructing a stone-lined drainage channel", caption: "Channel construction" },
      { src: "/photos/p21_x453_540x645.jpg", alt: "Close view of stonework in a drainage channel", caption: "Drain lining" },
      { src: "/photos/p21_x454_433x536.jpg", alt: "Drainage works beside a road and homes", caption: "Roadside drainage" },
      { src: "/photos/p21_x455_444x542.jpg", alt: "Worker finishing concrete in a drainage channel", caption: "Concrete drainage works" },
      { src: "/photos/p21_x456_540x648.jpg", alt: "Excavated channel prepared for drainage works", caption: "Drainage channel" },
    ],
  },
  {
    title: "Building works",
    photos: [
      { src: "/photos/p13_x165_1024x630.jpg", alt: "Masons building brick structures on a construction site", caption: "Brick construction" },
      { src: "/photos/p12_x160_547x439.jpg", alt: "Residential development and completed housing", caption: "Housing development" },
    ],
  },
  {
    title: "Land surveying",
    photos: [
      { src: "/photos/p13_x225_527x466.jpg", alt: "Surveyor using a total station to survey a site", caption: "Site surveying" },
      { src: "/photos/p12_x160_547x439.jpg", alt: "Residential development and completed housing", caption: "Land development" },
      { src: "/photos/p13_x164_739x780.jpg", alt: "Backhoe loader carrying out site preparation", caption: "Site preparation" },
    ],
  },
  {
    title: "Community & safety",
    photos: [
      { src: "/photos/p22_x462_675x451.jpg", alt: "Community members gathered at a service point", caption: "Community engagement" },
      { src: "/photos/p22_x460_1080x532.png", alt: "Community health outreach event", caption: "Health outreach" },
      { src: "/photos/p22_x463_675x451.jpg", alt: "Talmach site safety information displayed at a project", caption: "Site safety information" },
    ],
  },
];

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
  const links = ["About", "Group", "Services", "Fleet", "Projects", "Team", "Contact"];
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
      <motion.img className="hero-machine" src="/photos_diagonal_cutouts/p05_x68_excavator_cutout_1129x1384.png"
        alt="" aria-hidden="true" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.4 }} />
      <div className="wrap hero-in">
        <motion.div className="hero-copy" style={{ y: textY }}>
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

function BrandGroup() {
  return (
    <section id="group" className="light slim brand-group">
      <div className="wrap">
        <Reveal><h2>Our group</h2></Reveal>
        <hr className="brand-heading-rule" />
        <div className="brand-parent">
          <img src="/brand-units/talmach-parent.png" alt="Talmach group" />
        </div>
        <div className="brand-separator" aria-hidden="true" />
        <div className="brand-units">
          {businessUnits.map((unit, i) => (
            <motion.div key={unit.name} className={`brand-unit${unit.status ? " brand-unit-coming-soon" : ""}`} initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06 }} whileHover={{ y: -4 }}>
              <img src={unit.logo} alt={unit.name} loading="lazy" decoding="async" />
              {unit.status && <span className="brand-coming-soon">{unit.status}</span>}
            </motion.div>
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
                <div className="service-detail">
                  <div className="service-copy">
                    <h3>{s.name}</h3>
                    <p>{s.blurb}</p>
                    <ul>
                      {s.items.map((it, i) => (
                        <motion.li key={it} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05 * i }}>{it}</motion.li>
                      ))}
                    </ul>
                  </div>
                  <figure className="service-visual">
                    <img src={s.image} alt={s.imageAlt} loading="lazy" decoding="async" />
                    <figcaption><span>On-site work</span><strong>{s.name}</strong></figcaption>
                  </figure>
                </div>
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

function GalleryModal({ collection, onClose, returnFocusRef }: {
  collection: GalleryCollection;
  onClose: () => void;
  returnFocusRef: { readonly current: HTMLButtonElement | null };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const photo = collection.photos[activeIndex];
  const changePhoto = (offset: number) => {
    setActiveIndex((index) => (index + offset + collection.photos.length) % collection.photos.length);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      returnFocusRef.current?.focus();
    };
  }, [returnFocusRef]);

  return (
    <dialog ref={dialogRef} className="gallery-dialog" aria-labelledby="gallery-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === "Escape") { event.preventDefault(); onClose(); }
        if (event.key === "ArrowLeft") { event.preventDefault(); changePhoto(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); changePhoto(1); }
      }}>
      <div className="gallery-dialog-content">
        <div className="gallery-dialog-head">
          <div>
            <span>Project gallery</span>
            <h2 id="gallery-dialog-title">{collection.title}</h2>
          </div>
          <button className="dialog-close" type="button" onClick={onClose} aria-label="Close gallery">×</button>
        </div>
        <div className="gallery-carousel">
          <button className="gallery-nav" type="button" onClick={() => changePhoto(-1)}
            aria-label="Previous photo">‹</button>
          <figure className="gallery-photo">
            <div className="gallery-photo-frame">
              <motion.img key={photo.src} src={photo.src} alt={photo.alt}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }} />
              <span className="gallery-count" aria-live="polite">
                {activeIndex + 1} / {collection.photos.length}
              </span>
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
          <button className="gallery-nav" type="button" onClick={() => changePhoto(1)}
            aria-label="Next photo">›</button>
        </div>
        <div className="gallery-thumbnails" role="group" aria-label="Choose a gallery photo">
          {collection.photos.map((item, index) => (
            <button key={`${item.src}-${index}`} type="button" className="gallery-thumb"
              aria-label={`Show photo ${index + 1}: ${item.caption}`}
              aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>
              <img src={item.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}

function WorkGallery() {
  const [activeGallery, setActiveGallery] = useState<GalleryCollection | null>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="work-gallery">
      <div className="wrap">
        <Reveal><h2>Built on the ground</h2></Reveal>
        <div className="gallery-grid">
          {workGalleries.map((collection, i) => {
            const cover = collection.photos[0];
            return (
              <motion.div key={collection.title} className="gallery-card" initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }}>
                <button className="gallery-trigger" type="button"
                  aria-label={`View ${collection.title} photos (${collection.photos.length})`}
                  onClick={(event) => {
                    galleryTriggerRef.current = event.currentTarget;
                    setActiveGallery(collection);
                  }}>
                  <figure>
                    <div className="gallery-image">
                      <img src={cover.src} alt={cover.alt} loading="lazy" decoding="async" />
                    </div>
                    <figcaption>
                      <span>Our work</span>
                      <h3>{collection.title}</h3>
                      <span className="gallery-open">{collection.photos.length} photos <span aria-hidden="true">→</span></span>
                    </figcaption>
                  </figure>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
      {activeGallery && (
        <GalleryModal collection={activeGallery} onClose={() => setActiveGallery(null)}
          returnFocusRef={galleryTriggerRef} />
      )}
    </section>
  );
}

function ProfileModal({ profile, onClose, returnFocusRef }: {
  profile: Profile;
  onClose: () => void;
  returnFocusRef: { readonly current: HTMLButtonElement | null };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      returnFocusRef.current?.focus();
    };
  }, [returnFocusRef]);

  return (
    <dialog ref={dialogRef} className="profile-dialog" aria-labelledby="profile-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="profile-dialog-head">
        <div className="avatar big" aria-hidden="true">{initials(profile.name)}</div>
        <div>
          <h2 id="profile-title">{profile.name}</h2>
          <em>{profile.role}</em>
        </div>
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close profile">×</button>
      </div>
      <div className="profile-dialog-body">
        {profile.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </dialog>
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
          {clients.map((client, i) => (
            <motion.div key={client.name} className="client-card" initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }}>
              <img src={client.logo} alt={`${client.name} logo`} loading="lazy" decoding="async" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const openProfile = (profile: Profile, event: React.MouseEvent<HTMLButtonElement>) => {
    openerRef.current = event.currentTarget;
    setSelectedProfile(profile);
  };

  return (
    <section id="team">
      <div className="wrap">
        <Reveal><h2>The people behind the machines</h2></Reveal>
        <h3 className="team-subhead">Executive leadership</h3>
        <div className="leaders">
          {leaders.map((l) => (
            <Reveal key={l.name} className="leader">
              <button type="button" className="profile-trigger" onClick={(event) => openProfile(l, event)}>
                <div className="avatar big" aria-hidden="true">{initials(l.name)}</div>
                <div><h3>{l.name}</h3><em>{l.role}</em><p>{l.bio}</p><span className="profile-link">View full profile <span aria-hidden="true">→</span></span></div>
              </button>
            </Reveal>
          ))}
        </div>
        <h3 className="team-subhead">Production management</h3>
        <div className="team production-team">
          {productionManagement.map((t) => (
            <motion.button key={t.name} type="button" className="member profile-trigger" onClick={(event) => openProfile(t, event)}
              whileHover={{ y: -4, backgroundColor: "#ffd22e", color: "#000" }}>
              <div className="avatar">{initials(t.name)}</div>
              <div><b>{t.name}</b><span>{t.role}</span><span className="profile-link">View full profile <span aria-hidden="true">→</span></span></div>
            </motion.button>
          ))}
        </div>
        <h3 className="team-subhead supporting-heading">Supporting management</h3>
        <div className="team support-team">
          {supportingManagement.map((t) => (
            <motion.button key={t.name} type="button" className="member profile-trigger" onClick={(event) => openProfile(t, event)}
              whileHover={{ y: -4, backgroundColor: "#ffd22e", color: "#000" }}>
              <div className="avatar">{initials(t.name)}</div>
              <div>
                <b>{t.name}</b><span>{t.role}</span>
                <span className="support-bio">{t.bio}</span>
                <span className="profile-link">View full profile <span aria-hidden="true">→</span></span>
              </div>
            </motion.button>
          ))}
        </div>
        <div className="values">
          {values.map(([t, d]) => <Reveal key={t} className="value"><h3>{t}</h3><p>{d}</p></Reveal>)}
        </div>
      </div>
      {selectedProfile && <ProfileModal profile={selectedProfile} onClose={() => setSelectedProfile(null)} returnFocusRef={openerRef} />}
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
      <Nav /><Hero /><Marquee /><About /><BrandGroup /><Services /><Fleet /><WorkGallery /><Projects /><Clients /><Team /><Contact />
      <footer><div className="wrap">© {new Date().getFullYear()} Talmach Earthmoving and Plant Hire (Pvt) Ltd. Highlands, Zimbabwe.</div></footer>
    </MotionConfig>
  );
}

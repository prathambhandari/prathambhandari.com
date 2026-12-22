import { Arrow, Signature, SocialIcon } from "./Artwork";
import { connectLinks, products, trainingBatches } from "./content";

function Lanyard() {
  return (
    <div className="lanyard" aria-hidden="true">
      <div className="strap">
        <i /><i /><i />
      </div>
      <div className="clasp"><span className="glint" /></div>
      <div className="hinge" />
    </div>
  );
}

function Controls() {
  return (
    <div className="transport">
      <button type="button" className="key play" aria-label="Play slideshow" title="Play slideshow">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="start" d="M6 4q0-2.1 1.8-1.1l13 8q1.7 1.1 0 2.2l-13 8Q6 22 6 20Z" />
          <path className="stop" d="M5 3h5v18H5zm9 0h5v18h-5z" />
        </svg>
      </button>
      {["Previous", "Next"].map((label, i) => (
        <button key={label} type="button" className="key step" data-step={i ? 1 : -1}
          aria-label={`${label} slide`} title={`${label} slide`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 4h2.6v16H19zM3 4q0-2.1 1.8-1l12.5 8q1.6 1 0 2l-12.5 8Q3 22 3 20Z" />
          </svg>
        </button>
      ))}
      <span className="counter" aria-hidden="true">01 / 0{products.length + 2}</span>
      <button type="button" className="barcode" aria-label="Flip badge to contact card"
        title="Flip for contact details" aria-controls="contact-card">
        <span className="bars" />
        <span className="flip-label">Flip
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 7a8.5 8.5 0 1 1-1 8M5 2v6h6" />
          </svg>
        </span>
      </button>
    </div>
  );
}

function ContactCard() {
  return (
    <div className="face reverse" id="contact-card" inert>
      <div className="slot" aria-hidden="true" />
      <div className="print-card">
        <strong>Pratham Bhandari</strong>
        <span>Forward Deployed Engineer</span>
        <img src="/contact-qr.svg" width="296" height="296" alt="Scan for Pratham’s contact links" />
        <span>prathambhandari.com</span>
      </div>
      <button type="button" className="flip-back">
        <Arrow direction="left" /> Back
      </button>
      {connectLinks.map(({ label, href }) => (
        <a key={label} className="network" href={href} aria-label={label}
          target="_blank" rel="noreferrer"><SocialIcon name={label} /></a>
      ))}
    </div>
  );
}

function Slides() {
  const classroom = trainingBatches[0];
  return (
    <div className="screen">
      <div className="slide portrait" data-label="Pratham Bhandari">
        <div className="print" aria-hidden="true" />
        <img
          className="portrait__photo"
          src="/portrait.webp"
          srcSet="/portrait-448.webp 448w, /portrait-720.webp 720w, /portrait.webp 1122w"
          sizes="(max-width: 760px) min(55.5vw, 251px), (max-width: 1140px) 27vw, min(23vw, 342px)"
          width="1122"
          height="1402"
          alt="Pratham Bhandari"
          fetchPriority="high"
        />
        <Signature />
      </div>
      {products.map(item => (
        <a key={item.title} className="slide demo" data-label={item.title}
          href={item.liveUrl} target="_blank" rel="noreferrer" hidden>
          <img src={item.preview} alt="" loading="lazy" width={item.previewWidth} height={item.previewHeight} />
          <span>{item.title} <Arrow /></span>
        </a>
      ))}
      <a className="slide class-photo" data-label="Teaching at WinShriTech" href="#training" hidden>
        <img src={classroom.image} width={classroom.width} height={classroom.height} alt="" loading="lazy" />
        <span>Teaching <Arrow direction="down" /></span>
      </a>
    </div>
  );
}

export default function Viewer() {
  return (
    <div className="viewer" role="region" aria-roledescription="carousel" aria-label="Profile, work and teaching">
      <div className="device">
        <div className="rotor">
          <div className="casing" aria-hidden="true" />
          <div className="face front">
            <div className="slot" aria-hidden="true" />
            <Slides />
            <Controls />
            <div className="glare" aria-hidden="true" />
          </div>
          <ContactCard />
        </div>
        <Lanyard />
      </div>
      <div className="hint" aria-hidden="true">
        <svg viewBox="0 0 148 69" fill="none" stroke="currentColor" strokeWidth="1.6"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 34c-5-5-16 9-14 11 2 3 14-12 21-25-6 10-15 34-4 21l4-7-3 9c3-5 10-13 11-10l-1 3m12-4c-4-5-16 9-12 10 3 1 11-10 12-11-4 8-5 14 4 4m12-6c-5-5-17 12-11 10 3-1 9-9 10-11-4 13-16 34-21 30-4-5 18-19 27-21m9-9-5 12c3-4 13-18 10-10l-2 7c8-12 13-15 10-7-3 7-2 10 7 2 14-13-6-8-2 2 4 3 11-1 14-6" />
          <path d="M76 48c30 3 60-10 64-38m-10 9 11-12 3 14" />
        </svg>
      </div>
      <span className="announcement" aria-live="polite" aria-atomic="true" />
    </div>
  );
}

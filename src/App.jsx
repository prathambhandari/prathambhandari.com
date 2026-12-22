import { Arrow, Signature, SocialIcon } from "./Artwork";
import ProductDemo from "./ProductDemo";
import { ProjectArt, CaseStudy } from "./CaseStudy";
import SkillIcon from "./SkillIcon";
import Viewer from "./Viewer";
import {
  certificates, connectLinks, course, experience,
  products, projects, reviews, skillGroups, trainingBatches,
} from "./content";

const navLinks = [
  ["products", "Work"],
  ["training", "Teaching"],
  ["experience", "Experience"],
];

function Header() {
  return (
    <header className="masthead">
      <div className="wrap bar">
        <nav aria-label="Primary">
          <a href="#top" aria-current="location">Home</a>
          <button className="menu" type="button" aria-label="Menu"
            aria-controls="primary" aria-expanded="false">
            <span /><span />
          </button>
          <div id="primary">
            {navLinks.map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </div>
        </nav>
        <div className="local-time">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.4" aria-hidden="true">
            <g className="sun" strokeLinecap="round">
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 1v2.5M12 20.5V23M1 12h2.5m17 0H23M4.2 4.2 6 6m12 12 1.8 1.8M4.2 19.8 6 18M18 6l1.8-1.8" />
            </g>
            <path className="moon" strokeLinejoin="round" d="M20.8 15A9.5 9.5 0 0 1 9 3.2 9.5 9.5 0 1 0 20.8 15Z" />
          </svg>
          Mangalore, IN <time />
        </div>
        <a href="#contact" className="pill contact-link">Let’s talk <Arrow /></a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="name">
      <div className="wrap hero__layout">
        <div className="hero__copy">
          <h1 id="name">Pratham <br />Bhandari<span aria-hidden="true" /></h1>
          <p className="intro">
            I’m a <strong>Forward Deployed Engineer</strong> and educator.
            I build web apps and AI products, and I’ve taught
            Git and GitHub to over <a href="#courses">7,000 students</a>.
          </p>
          <div className="actions">
            <a className="pill primary" href="#products">View work <Arrow direction="down" /></a>
            {connectLinks.map(({ label, href }) => (
              <a key={label} className="social" href={href} aria-label={label}
                target="_blank" rel="noreferrer">
                <SocialIcon name={label} />
              </a>
            ))}
          </div>
        </div>
        <Viewer />
      </div>
    </section>
  );
}

function Preview({ item }) {
  return <img src={item.preview} width={item.previewWidth} height={item.previewHeight}
    srcSet={item.demo ? `${item.preview.replace(".webp", "-640.webp")} 640w, ${item.preview} ${item.previewWidth}w` : undefined}
    sizes={item.demo ? "auto, 18vw" : undefined}
    alt="" loading="lazy" decoding="async" />;
}

function Enlarge({ label, index }) {
  return (
    <button type="button" className="enlarge" data-index={index}
      aria-haspopup="dialog" aria-label={`Enlarge ${label}`} hidden>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6" />
      </svg>
    </button>
  );
}

function Gallery() {
  return (
    <dialog className="gallery" aria-labelledby="gallery-title">
      <div className="gallery__bar">
        <div className="gallery__caption" aria-live="polite" aria-atomic="true">
          <span className="gallery__count" />
          <h2 id="gallery-title" />
        </div>
        <button className="gallery__close" type="button" aria-label="Close preview">
          <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7"
            strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
        </button>
      </div>
      <div className="gallery__picture" role="group" aria-label="Image preview" />
      <div className="gallery__bar">
        <p className="gallery__description" />
        <a className="text-link" href={products[0].liveUrl} target="_blank" rel="noreferrer">
          <span>Visit site</span><Arrow />
        </a>
        <div className="gallery__controls">
          <button className="gallery__zoom" type="button" aria-label="Zoom in">
            <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none"
              strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6M7 10h6" />
              <path className="plus" d="M10 7v6" />
            </svg>
          </button>
          <button type="button" aria-label="Previous image" data-direction="-1"><Arrow direction="left" /></button>
          <button type="button" aria-label="Next image" data-direction="1"><Arrow direction="right" /></button>
        </div>
      </div>
    </dialog>
  );
}

function Work() {
  return (
    <section className="section work" id="products" aria-label="Work">
      <div className="wrap" id="cases">
        <div className="featured">
          <div className="heading">
            <h2>Selected work</h2>
            <a className="text-link" href="#cases">View all projects <Arrow direction="right" /></a>
          </div>
          <div className="pair">
            {products.map((item, index) => (
              <article key={item.title}>
                <div className="cover">
                  <ProjectArt item={item} />
                  <ProductDemo item={item} />
                  <button className="study-open" type="button" aria-haspopup="dialog"
                    aria-controls={`study-${item.demo}`} aria-label={`${item.title} case study`} hidden>
                    <span>Case study <Arrow direction="right" /></span>
                  </button>
                  <Enlarge label={`${item.title} preview`} index={index} />
                </div>
                <div className="product-heading">
                  <a className="product" href={item.liveUrl} target="_blank" rel="noreferrer">
                    <h3>{item.title} <Arrow /></h3>
                  </a>
                  <button type="button" className="run-demo" hidden>
                    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                      <path d="M3 1 15 8 3 15Z" />
                      <rect x="2" y="2" width="12" height="12" rx="2" />
                    </svg>
                    <span>Demo</span>
                  </button>
                </div>
                <p>{item.description}</p>
                <ul className="tags">
                  {item.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
        <div className="archive">
          <div className="heading">
            <h2>All projects</h2>
            <a className="text-link" href="#products"><Arrow direction="left" /> Selected work</a>
          </div>
          <ul>
            {[...products, ...projects].map((item, index) => (
              <li className="project-row" key={item.title}>
                <a className="project" href={item.liveUrl ?? item.preview} target="_blank" rel="noreferrer">
                  <Preview item={item} />
                  <div>
                    <h3>{item.title} <Arrow /></h3>
                    <p>{item.description}</p>
                    {!item.liveUrl && <span className="text-link">View design</span>}
                  </div>
                </a>
                {item.codeUrl && (
                  <a className="text-link" href={item.codeUrl} target="_blank" rel="noreferrer">
                    Source code <Arrow />
                  </a>
                )}
                <Enlarge label={`${item.title} preview`} index={index} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Teaching() {
  return (
    <section className="section teaching" id="training">
      <div className="wrap">
        <div className="heading">
          <h2>Teaching</h2>
          <p>At WinShriTech, I teach full-stack development and AI data analytics to 120+ students. We write code together, from SQL queries to full web apps.</p>
        </div>
        <div className="pair">
          {trainingBatches.map((batch, index) => (
            <figure key={batch.id}>
              <img src={batch.image} width={batch.width} height={batch.height}
                srcSet={`${batch.image.replace('.webp', '-640.webp')} 640w, ${batch.image} ${batch.width}w`}
                sizes="auto, (max-width: 760px) min(88vw, 550px), (max-width: 1140px) 45vw, min(41vw, 634px)"
                alt={`Pratham teaching the ${batch.label} class at WinShriTech`} loading="lazy" decoding="async" />
              <figcaption>{batch.label} class</figcaption>
              <Enlarge label={`${batch.label} class photo`} index={index} />
            </figure>
          ))}
        </div>

        <article id="courses" className="course">
          <a href={course.href} target="_blank" rel="noreferrer" aria-label={course.previewAlt}>
            <Preview item={course} />
          </a>
          <div>
            <div className="meta">
              <span>{course.platform}</span>
              <span><span className="star" aria-hidden="true">★</span> {course.rating}/5 ({course.ratingCount} ratings)</span>
              <span>{course.students.toLocaleString("en-US")} students</span>
            </div>
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <a className="text-link" href={course.href} target="_blank" rel="noreferrer">View course <Arrow /></a>
          </div>
        </article>
        <div id="reviews" className="reviews">
          {reviews.map(review => (
            <blockquote key={review.name}>
              <span className="star" role="img" aria-label={`${review.rating} out of 5 stars`}>
                {"★".repeat(review.rating)}
              </span>
              <p>“{review.text}”</p>
              <cite>
                <a href={`${course.href}#reviews`} target="_blank" rel="noreferrer" className="text-link">
                  {review.name} <Arrow />
                </a>
              </cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Position({ job }) {
  const row = (
    <>
      <span className="employer" data-company={job.org} aria-hidden="true">
        {job.logo ? <img src={job.logo} width="44" height="44" loading="lazy" alt="" /> :
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18" />
          </svg>}
      </span>
      <span className="role">{job.role}<span>{job.org}</span></span>
      <span className="period">{job.period}</span>
    </>
  );
  return (
    <li className="position">
      {job.detail ? (
        <details>
          <summary>{row}</summary>
          <p>{job.detail} <a className="text-link" href={job.related.href}>{job.related.label} <Arrow direction="up" /></a></p>
        </details>
      ) : <div>{row}</div>}
    </li>
  );
}

function Background() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <div className="split">
          <h2>Experience</h2>
          <ol>
            {experience.map(job => <Position job={job} key={job.org} />)}
          </ol>
        </div>
        <section className="split" id="skills">
          <h2>Skills</h2>
          <div className="skill-groups">
            {skillGroups.map(({ category, items }) => (
              <div className="skill" key={category}>
                <h3>{category}</h3>
                <ul>
                  {items.map(name => (
                    <li key={name}><SkillIcon name={name} />{name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <div className="split" id="more">
          <h2>Certificates</h2>
          <ul>
            {certificates.map(item => (
              <li className="job" key={item.id}>
                <div>
                  <h3>
                    {item.credentialUrl ? (
                      <a className="text-link" href={item.credentialUrl} target="_blank" rel="noreferrer">
                        {item.title} <Arrow />
                      </a>
                    ) : item.title}
                  </h3>
                  <p>{[item.issuer, item.skills, item.credentialId].filter(Boolean).join(" · ")}</p>
                </div>
                <span>{item.issued}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="section">
      <div className="wrap">
        <div className="heading">
          <h2>Let’s talk</h2>
          <div className="actions">
            {connectLinks.map(({ label, href }) => (
              <a className="pill" key={label} href={href} target="_blank" rel="noreferrer">
                <SocialIcon name={label} />{label}<Arrow />
              </a>
            ))}
          </div>
        </div>
        <div className="end">
          <span>© {new Date().getFullYear()} Pratham Bhandari</span>
          <Signature />
          <a href="#top" className="text-link">Back to top <Arrow direction="up" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#top">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Teaching />
        <Background />
      </main>
      <Contact />
      <Gallery />
      {products.map(item => <CaseStudy key={item.demo} item={item} />)}
    </>
  );
}

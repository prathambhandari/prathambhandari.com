import { Arrow, Enlarge } from "./Artwork";

function Sheet() {
  return (
    <div className="sample-sheet">
      <strong>Sophia Montgomery</strong>
      <span className="sample-title">Senior Full-Stack Product Engineer</span>
      <div className="sample-meta">San Francisco, CA &nbsp; / &nbsp; Portfolio &nbsp; / &nbsp; GitHub</div>
      <b>Professional summary</b>
      <div>Product engineer working across design, development and infrastructure. I build tools that help teams ship reliable software.</div>
      <b>Work experience</b>
      <strong>Staff Frontend Engineer</strong>
      <div>Aether Dynamics &nbsp; · &nbsp; Mar 2022 to Present</div>
      <b>Education</b>
      <div>University of California, Berkeley</div>
    </div>
  );
}

// One vector path for the entire audio track, rendered at build time.
const levels = [
  2,5,3,8,4,2,3,2,5,4,2,5,6,10,7,4,2,2,3,4,3,2,4,7,5,3,5,9,7,4,2,3,
  2,4,3,8,11,7,3,2,2,4,2,4,6,4,3,4,2,5,6,2,4,5,7,3,5,4,3,2,3,2,3,7,
  4,10,8,3,2,2,3,2,5,7,4,4,6,3,3,2,3,4,2,5,7,9,6,4,2,3,2,4,3,4,6,10,
  6,8,3,2,4,2,3,4,5,4,6,9,5,4,3,2,3,2,7,3,2,6,3,4,2,2,3,7,4,2,3,2,
];
const waveform = levels.map((h, i) => `M${i * 4 + 2} ${16 - h}v${h * 2}`).join("");

function ClipPoster({ image }) {
  return (
    <div className="art art-clips" aria-hidden="true">
      <img {...image} alt="" loading="lazy" decoding="async" />
      <div className="clip-brand">
        <svg viewBox="0 0 28 20" fill="#ffdd72">
          <path d="M0 20 10.5 0H17L6.5 20ZM10 20 18.6 4 27.5 20H21L18.6 15.6 16.3 20Z" />
        </svg>
        ArkClip
      </div>
      <svg className="clip-track" viewBox="0 0 512 32" fill="#fff">
        <defs>
          <linearGradient id="progress">
            <stop offset="34%" stopColor="#ffdd72" />
            <stop offset="34%" stopColor="#ffdd72" stopOpacity=".38" />
          </linearGradient>
        </defs>
        <path d={waveform} stroke="url(#progress)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M170 0h8l-3 6v26h-2V6Z" />
      </svg>
    </div>
  );
}

export function ProjectArt({ item }) {
  return item.demo === "clips" ? (
    <ClipPoster image={item.badge} />
  ) : (
    <div className="art art-resume" aria-hidden="true">
      <div className="paper">
        <Sheet />
        <svg className="paperclip" viewBox="0 0 42 110" fill="none" strokeWidth="5" strokeLinecap="round">
          <defs>
            <linearGradient id="steel" x1="0" y1="0" x2=".15" y2="1">
              <stop stopColor="#5f687a" />
              <stop offset=".08" stopColor="#f6fbff" />
              <stop offset=".18" stopColor="#697280" />
              <stop offset=".5" stopColor="#eef3ff" />
              <stop offset=".85" stopColor="#636a77" />
              <stop offset=".96" stopColor="#d1d4d9" />
              <stop offset="1" stopColor="#4f5765" />
            </linearGradient>
          </defs>
          <path d="M37 23V19a16 16 0 0 0-32 0v73a11 11 0 0 0 22 0V40" stroke="#576071" strokeWidth="6" />
          <path d="M37 23V19a16 16 0 0 0-32 0v73a11 11 0 0 0 22 0V40" stroke="url(#steel)" />
        </svg>
      </div>
      <div className="type-panel">
        <span>Job title</span>
        <div>Senior Full-Stack Product Engineer<i /></div>
      </div>
    </div>
  );
}

function CropControl() {
  return (
    <fieldset className="crop-control">
      <legend className="visually-hidden">Preview framing</legend>
      <label>
        <input type="radio" className="visually-hidden" name="framing" value="wide" defaultChecked />
        <span>16:9 wide</span>
      </label>
      <label>
        <input type="radio" className="visually-hidden" name="framing" value="vertical" />
        <span>9:16 crop</span>
      </label>
    </fieldset>
  );
}

function ClipStudy({ chapters }) {
  return (
    <div className="clip-chapters">
      {chapters.map(({ src, width, height, title, detail, alt, compareCrop }, index) => (
        <div className="chapter" key={src}>
          <div>
            <span className="chapter-index" aria-hidden="true">0{index + 1} / 0{chapters.length}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
            {compareCrop && <CropControl />}
          </div>
          <figure>
            <img src={src} width={width} height={height} alt={alt} loading="lazy" />
            <Enlarge label={`screenshot: ${title}`} index={index} />
          </figure>
        </div>
      ))}
    </div>
  );
}

function ResumeStudy({ item }) {
  return (
    <>
      <div className="chapter">
        <div>
          <h3>See each edit on the page</h3>
          <p>A longer job title can push the next line down. Keeping the editor and the formatted page in sync makes that change visible while you type.</p>
          <label className="sample-editor">
            Try a different job title
            <input type="text" maxLength="64" defaultValue="Senior Full-Stack Product Engineer"
              autoComplete="off" aria-controls="sample-document" />
          </label>
        </div>
        <div className="sample-preview" id="sample-document"><Sheet /></div>
      </div>
      <div className="chapter">
        <div>
          <h3>Check the final layout</h3>
          <p>The page count and zoom controls sit beside the preview. You can spot a section that spills onto a second page, shorten it, then export the finished résumé as a PDF.</p>
        </div>
        <figure>
          <img src={item.preview} width={item.previewWidth} height={item.previewHeight}
            alt="Résumé preview showing the page count, zoom controls and PDF export" loading="lazy" />
          <Enlarge label="résumé editor screenshot" index={0} />
        </figure>
      </div>
    </>
  );
}

export function CaseStudy({ item }) {
  const id = `study-${item.demo}`;
  const clips = item.demo === "clips";
  return (
    <dialog className="study" id={id} aria-labelledby={`${id}-title`}>
      <div className="study-bar">
        <button type="button" className="text-link study-back"><Arrow direction="left" /> Back to work</button>
        <a className="text-link" href={item.liveUrl} target="_blank" rel="noreferrer">Visit site <Arrow /></a>
      </div>
      <div className="study-content">
        <div className="study-intro">
          <h2 id={`${id}-title`}>{item.title}</h2>
          <p>{clips
            ? "I built ArkClip to turn long recordings into short videos. It finds highlights and tracks the speaker, while you choose the editing style, adjust the framing and edit the captions."
            : "I built My Simple Resume so people can see how a change reads on the final page without downloading a new PDF after every edit."}</p>
          <ul className="tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        </div>
        {clips ? <ClipStudy chapters={item.chapters} /> : <ResumeStudy item={item} />}
        <button type="button" className="study-next text-link" aria-controls={clips ? "study-resume" : "study-clips"}>
          {clips ? "My Simple Resume" : "ArkClip"} <Arrow direction="right" />
        </button>
      </div>
    </dialog>
  );
}

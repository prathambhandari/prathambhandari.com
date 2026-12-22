import { Arrow } from "./Artwork";

const edits = [
  {
    file: "virality-scoring",
    title: "Find the opening line",
    detail: "A strong quote can be buried halfway through a recording. Arkclip pairs each suggested clip with its timestamp and transcript so an editor can read the surrounding lines before choosing a cut.",
    alt: "Time-stamped transcript with a highlighted quote and three ranked clip previews",
  },
  {
    file: "speaker-reframe",
    title: "Follow the speaker",
    detail: "A center crop can cut both people out of a two-person interview. The vertical frame follows the active speaker. A side-by-side preview shows where the captions land.",
    alt: "A wide interview and a captioned portrait crop centered on the speaker",
  },
  {
    file: "export-workflow",
    title: "Export the cut",
    detail: "A clip for a vertical feed needs a different frame from a landscape player. The export view brings aspect ratios, caption options and the batch queue together.",
    alt: "Timeline, captioned clip and export settings for multiple aspect ratios",
  },
];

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

function Frame() {
  return <img src="/previews/arkclip-speaker-reframe.webp" width="1032" height="549" alt=""
    decoding="async" loading="lazy" />;
}

export function ProjectArt({ item }) {
  return item.demo === "clips" ? (
    <div className="art art-clips" aria-hidden="true">
      <div className="edit-window"><Frame /></div>
      <div className="edit-output"><Frame /></div>
    </div>
  ) : (
    <div className="art art-resume" aria-hidden="true">
      <Sheet />
      <div className="type-panel">
        <span>Job title</span>
        <div>Senior Full-Stack Product Engineer<i /></div>
      </div>
    </div>
  );
}

function ClipStudy() {
  return (
    <div className="clip-chapters">
      {edits.map(({ file, title, detail, alt }, index) => (
        <div className="chapter" key={file}>
          <div>
            <span className="chapter-index" aria-hidden="true">0{index + 1} / 03</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </div>
          <img src={`/previews/arkclip-${file}.webp`} width="1032" height="549" alt={alt} loading="lazy" />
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
        <img src={item.preview} width={item.previewWidth} height={item.previewHeight}
          alt="Résumé preview showing the page count, zoom controls and PDF export" loading="lazy" />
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
            ? "I built Arkclip to help editors turn long interviews into short videos. The workflow starts with the words and ends with a captioned cut."
            : "I built My Simple Resume so people can see how a change reads on the final page without downloading a new PDF after every edit."}</p>
          <ul className="tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        </div>
        {clips ? <ClipStudy /> : <ResumeStudy item={item} />}
        <button type="button" className="study-next text-link" aria-controls={clips ? "study-resume" : "study-clips"}>
          {clips ? "My Simple Resume" : "Arkclip"} <Arrow direction="right" />
        </button>
      </div>
    </dialog>
  );
}

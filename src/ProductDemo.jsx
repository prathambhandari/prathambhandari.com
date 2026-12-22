const workflow = [
  ["virality-scoring", "Pick highlights from the transcript"],
  ["speaker-reframe", "Reframe the speaker and add captions"],
  ["export-workflow", "Export clips in multiple formats"],
];

function Clips() {
  return workflow.map(([file, step]) => (
    <img key={file} src={`/previews/arkclip-${file}.webp`} alt={step}
      width="1032" height="549" loading="lazy" />
  ));
}

function Resume({ screenshot }) {
  const role = "Product Designer";
  return (
    <div className="resume-example">
      <div className="resume-editor">
        <span>Job title</span>
        <div className="example-field"><span>{role}</span></div>
        <span className="export">Export PDF</span>
        <span className="downloaded">✓ PDF ready</span>
      </div>
      <div className="resume-page">
        <img src={screenshot} width="1024" height="500" loading="lazy" alt="" />
        <div className="example-role"><span>{role}</span></div>
      </div>
    </div>
  );
}

export default function ProductDemo({ item }) {
  return (
    <template>
      <div className="walkthrough" aria-hidden="true">
        {item.demo === "clips" ? <Clips /> : <Resume screenshot={item.preview} />}
      </div>
    </template>
  );
}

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
        {item.chapters ? item.chapters.map(({ src, width, height }) => (
          <img key={src} src={src} width={width} height={height} alt="" loading="lazy" />
        )) : <Resume screenshot={item.preview} />}
      </div>
    </template>
  );
}

import { siInstagram } from "simple-icons";

export function Arrow({ direction = "out" }) {
  return (
    <svg className={`arrow arrow--${direction}`} width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Preview({ item, sizes = "18vw" }) {
  return <img src={item.preview} width={item.previewWidth} height={item.previewHeight}
    srcSet={item.demo ? `${item.preview.replace(".webp", "-640.webp")} 640w, ${item.preview} ${item.previewWidth}w` : undefined}
    sizes={item.demo ? `auto, ${sizes}` : undefined}
    alt="" loading="lazy" decoding="async" />;
}

export function Enlarge({ label, index }) {
  return (
    <button type="button" className="enlarge" data-index={index}
      aria-haspopup="dialog" aria-label={`Enlarge ${label}`} title={`Enlarge ${label}`} hidden>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6" />
      </svg>
    </button>
  );
}

export function SocialIcon({ name }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {name === "Instagram" && <path d={siInstagram.path} />}
      {name === "GitHub" && (
        <path d="M12 .7C5.63.7.5 5.88.5 12.29c0 5.1 3.29 9.44 7.86 10.97.57.1.78-.25.78-.56v-2.15c-3.2.7-3.87-1.37-3.87-1.37-.52-1.35-1.28-1.7-1.28-1.7-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.2 1.76 1.2 1.03 1.79 2.7 1.28 3.36.98.1-.76.4-1.28.73-1.58-2.55-.3-5.24-1.29-5.24-5.73 0-1.27.44-2.3 1.18-3.12-.12-.3-.5-1.48.11-3.08 0 0 .97-.31 3.17 1.19a10.7 10.7 0 0 1 5.76 0c2.2-1.5 3.16-1.19 3.16-1.19.63 1.6.24 2.79.12 3.08a4.56 4.56 0 0 1 1.18 3.12c0 4.46-2.7 5.43-5.27 5.72.42.37.78 1.08.78 2.17v3.16c0 .3.2.67.79.56a11.59 11.59 0 0 0 7.84-10.97C23.5 5.88 18.36.7 12 .7Z" />
      )}
      {name === "LinkedIn" && (
        <path fillRule="evenodd" d="M3.1 1.1h17.8a2 2 0 0 1 2 2v17.8a2 2 0 0 1-2 2H3.1a2 2 0 0 1-2-2V3.1a2 2 0 0 1 2-2ZM4.4 9.3h3.3v10.4H4.4zm1.65-5.2a1.92 1.92 0 1 0 0 3.84 1.92 1.92 0 0 0 0-3.84ZM10 9.3h3.12v1.43h.04a3.5 3.5 0 0 1 3.16-1.7c3.35 0 3.98 2.15 3.98 4.95v5.72H17v-5.08c0-1.22-.03-2.79-1.71-2.79-1.72 0-1.99 1.32-1.99 2.7v5.17H10Z" />
      )}
    </svg>
  );
}

export function Signature() {
  return (
    <svg className="signature" viewBox="0 0 224 96" aria-hidden="true"
      stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth="2.3">
        <path d="M8 42C-2 46 4 34 19 23 44 4 73 2 65 26 59 43 27 59 16 56 7 53 31 41 47 39M44 18Q31 38 18 82Q32 59 53 47" />
        <path d="M42 66Q50 44 55 43L50 58Q63 40 66 44L64 49 73 46C82 43 80 48 77 47 70 45 60 63 64 63Q67 64 80 48C73 67 84 54 91 46M113 14C103 24 86 61 88 64Q89 66 102 52M78 38L139 31" />
        <path d="M103 55Q139 -4 128 8C118 17 99 63 102 61Q124 34 119 45C109 68 123 51 129 46 137 38 142 46 138 44 132 40 117 69 137 49L142 43C133 66 151 43 156 42L150 55Q173 31 165 47L162 53Q182 30 177 44C171 63 184 51 195 45Q209 39 219 40" />
      </g>
      <path strokeWidth="1.6" d="M47 80Q86 64 210 61Q105 68 81 77" />
    </svg>
  );
}

import {
  siDocker, siExpress, siFastapi, siGit, siGithub, siJavascript, siLinux,
  siMongodb, siNextdotjs, siNodedotjs, siNumpy, siPandas, siPython, siQdrant,
  siReact, siSupabase, siTailwindcss, siTypescript,
} from "simple-icons";

const icons = {
  Python: siPython,
  NumPy: siNumpy,
  Pandas: siPandas,
  Qdrant: siQdrant,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  Express: siExpress,
  FastAPI: siFastapi,
  MongoDB: siMongodb,
  Supabase: siSupabase,
  Docker: siDocker,
  Linux: siLinux,
  Git: siGit,
  GitHub: siGithub,
};

export default function SkillIcon({ name }) {
  const icon = icons[name];
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
      {icon ? (
        <path d={icon.path} fill="currentColor" />
      ) : (
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none">
          {name === "SQL" && <>
            <ellipse cx="12" cy="5.5" rx="8.5" ry="3.5" />
            <path d="M3.5 5.5v13c0 4.6 17 4.6 17 0v-13M3.5 12c0 4.6 17 4.6 17 0" />
          </>}
          {name === "AWS" && <path d="M7 19h11a5 5 0 0 0 .52-9.97A7.5 7.5 0 0 0 4.1 9.6 5 5 0 0 0 7 19Z" />}
        </g>
      )}
    </svg>
  );
}

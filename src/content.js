export const experience = [
  {
    role: "Full-Stack & Data Analyst Trainer",
    org: "WinShriTech",
    logo: "/marks/winshritech.png",
    detail: "I teach more than 120 students to work with data in Python and SQL and build full-stack web applications. We work through examples together in live coding sessions.",
    related: { href: "#training", label: "Inside the classroom" },
    period: "Aug 2026 to Present",
  },
  {
    role: "Forward Deployed Engineer",
    org: "Freelance",
    detail: "I build and deploy web apps and AI tools. My projects include Arkclip, which turns recordings into captioned clips, and My Simple Resume, a résumé editor with a live PDF preview.",
    related: { href: "#products", label: "Explore the projects" },
    period: "Jan 2019 to Present",
  },
  {
    role: "Junior Support Engineer",
    org: "UnifyCX",
    logo: "/marks/unifycx.webp",
    period: "Mar 2025 to Jul 2025",
  },
  {
    role: "Technical Assistant & Program Manager",
    org: "MicroDegree · Mangalore",
    logo: "/marks/microdegree.png",
    period: "Apr 2022 to Sep 2023",
  },
];

export const connectLinks = [
  { label: "GitHub", href: "https://github.com/prathambhandari" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prathambhandari",
  },
];

export const course = {
  title: "Git and GitHub: Collaboration and Version Control Unveiled",
  platform: "Udemy",
  href: "https://www.udemy.com/course/git-and-github-collaboration-and-version-control-unveiled/",
  description:
    "Follow a change from your first commit to a merged pull request. I cover branching, rebasing and how to work on a shared codebase.",
  rating: 4.5,
  ratingCount: 61,
  students: 7145,
  preview: "/previews/udemy-git-github.webp",
  previewWidth: 480,
  previewHeight: 270,
  previewAlt: "Git and GitHub Udemy course",
};

export const reviews = [
  {
    name: "Sudhakar",
    rating: 5,
    text: "Learning new things is enjoyable and easy to understand with his clear and uncomplicated teaching method.",
  },
  {
    name: "Gemechu",
    rating: 5,
    text: "For me this course is nice and I understand 100% because I have some basic knowledge. Now it is clear for me.",
  },
  {
    name: "Alejandro Serrano",
    rating: 5,
    text: "It is a good course for someone who wants to start with Git and GitHub, and if English is not your native language, it can help you practice English too.",
  },
];

export const products = [
  {
    title: "Arkclip",
    demo: "clips",
    description:
      "Turn a long recording into short clips with automatic transcription, highlight detection and captions.",
    preview: "/previews/arkclip.webp",
    previewWidth: 1024,
    previewHeight: 504,
    liveUrl: "https://arkclip.com/",
    tags: ["Next.js", "Python FastAPI", "AWS", "AI Video"],
  },
  {
    title: "My Simple Resume",
    demo: "resume",
    description:
      "Write a résumé, preview each change as you type and export the finished page as a PDF.",
    preview: "/previews/my-simple-resume.webp",
    previewWidth: 1024,
    previewHeight: 500,
    liveUrl: "https://www.mysimpleresume.com/",
    tags: ["Svelte", "Tailwind CSS", "PDF Export"],
  },
];

export const trainingBatches = [
  {
    id: "batch-1",
    label: "CSE",
    image: "/previews/CSE.webp",
    width: 830,
    height: 554,
  },
  {
    id: "batch-2",
    label: "ISE",
    image: "/previews/ISE.webp",
    width: 828,
    height: 563,
  },
];

export const certificates = [
  {
    id: "complete-web-developer-udemy",
    title: "Complete Web Developer",
    issuer: "Udemy",
    issued: "Jun 2023",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-d71a8b84-1663-432f-bd03-414501b921c1/",
  },
  {
    id: "diploma-basic-programming-keonics",
    title: "Diploma in Basic Programming",
    issuer: "Keonics, India",
    issued: "Apr 2020",
    skills: "C (Programming Language)",
  },
  {
    id: "java-microdegree",
    title: "Java",
    issuer: "MicroDegree",
    issued: "May 2023",
    credentialId: "JAC-142",
    skills: "Java",
  },
];

export const skillGroups = [
  {
    category: "AI & Data",
    items: ["Python", "NumPy", "Pandas", "SQL", "Qdrant"],
  },
  {
    category: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "FastAPI", "MongoDB", "Supabase"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Docker", "Linux", "Git", "GitHub"],
  },
];

export const projects = [
  {
    title: "Chat with PDF",
    description:
      "Ask questions about a PDF using retrieval-augmented generation and Qdrant.",
    preview: "/previews/chat-with-pdf.webp",
    previewWidth: 1024,
    previewHeight: 598,
    liveUrl: "https://chat-with-pdf-k1yg.onrender.com/",
  },
  {
    title: "Victor Grossman Memorial",
    description:
      "A memorial site for Victor Grossman, an American activist based in Berlin.",
    preview: "/previews/victor-grossman.webp",
    previewWidth: 1024,
    previewHeight: 532,
    liveUrl: "https://victorgrossman.com/",
  },
  {
    title: "Devify Labs",
    description:
      "A studio site for a team building web and mobile apps for startups.",
    preview: "/previews/devify-labs.webp",
    previewWidth: 1024,
    previewHeight: 555,
    liveUrl: "https://www.devifylabs.com/",
  },
  {
    title: "GitHub Finder",
    description: "Find GitHub profiles by name.",
    preview: "/previews/github-finder.webp",
    previewWidth: 900,
    previewHeight: 435,
    liveUrl: "https://githubusernamefind.netlify.app/",
    codeUrl: "https://github.com/prathambhandari/Github_finder",
  },
  {
    title: "Wood Run",
    description: "Endless runner mobile game created in 2019 using Unity.",
    preview: "/previews/wood-run.webp",
    previewWidth: 800,
    previewHeight: 548,
    liveUrl: "https://prathambhandari.github.io/wood-run/",
  },
  {
    title: "Q-Sales",
    description: "An e-commerce interface designed in Adobe XD.",
    preview: "/previews/q-sales.webp",
    previewWidth: 1024,
    previewHeight: 574,
  },
];

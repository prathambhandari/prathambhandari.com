// The two display headings share a 100-unit cap height. Positions are
// optically spaced for each word, especially the overlapping A/T pair.
const letters = {
  P: "M0 0H29C49 0 60 11 60 31V35C60 55 49 66 29 66H19V100H0ZM19 16V50H28Q41 50 41 35V31Q41 16 28 16Z",
  R: "M0 0H29C50 0 60 11 60 30V33Q60 53 46 60L63 100H42L28 64H19V100H0ZM19 16V48H28Q41 48 41 33V31Q41 16 28 16Z",
  A: "M0 100L20 0H46L66 100H46L43 81H22L19 100ZM24.5 65H40.5L32.5 17Z",
  T: "M0 0H58V17H38.5V100H19.5V17H0Z",
  H: "M0 0H19V40H42V0H61V100H42V57H19V100H0Z",
  M: "M0 0H26L40 66L54 0H80V100H62V35L48 100H32L18 35V100H0Z",
  B: "M0 0H31Q59 0 59 25V28Q59 43 47 48Q61 53 61 70V73Q61 100 32 100H0ZM19 16V41H28Q40 41 40 29V27Q40 16 28 16ZM19 56V84H29Q42 84 42 71V69Q42 56 29 56Z",
  N: "M0 0H20L45 60V0H63V100H43L18 40V100H0Z",
  D: "M0 0H28C50 0 61 12 61 35V65C61 88 50 100 28 100H0ZM19 16V84H27Q42 84 42 65V35Q42 16 27 16Z",
  I: "M0 0H19V100H0Z",
  L: "M0 0H19V83H51V100H0Z",
  E: "M0 0H54V17H19V40H50V56H19V83H54V100H0Z",
  "’": "M0 0H18V17L8 36H0L6 17H0Z",
  S: "M0 69H19V73Q19 86 31 86Q42 86 42 75C42 55 2 55 2 26Q2 -1 31 -1Q60 -1 60 28V30H41V27Q41 15 30 15Q20 15 20 25C20 43 61 43 61 73Q61 101 30 101Q0 101 0 72Z",
  K: "M0 0H19V44L43 0H64L38 44L65 100H44L26 62L19 74V100H0Z",
};

function Line({ word, positions, transform }) {
  return (
    <g transform={transform}>
      {[...word].map((letter, i) => (
        <path key={positions[i]} transform={`translate(${positions[i]})`} d={letters[letter]} />
      ))}
    </g>
  );
}

export function Name() {
  return (
    <h1 id="name">
      <span className="visually-hidden">Pratham Bhandari</span>
      <svg aria-hidden="true" viewBox="0 0 487 208" fill="currentColor" fillRule="evenodd">
        <Line word="PRATHAM" positions={[0, 64, 129, 182, 244, 309, 379]} transform="scale(1.061 1)" />
        <Line word="BHANDARI" positions={[0, 65, 130, 200, 269, 331, 401, 468]} transform="translate(0 108)" />
      </svg>
    </h1>
  );
}

export function ContactTitle() {
  return (
    <h2 id="contact-title">
      <span className="visually-hidden">Let’s talk</span>
      <svg aria-hidden="true" viewBox="0 -1 520 102" fill="currentColor" fillRule="evenodd">
        <Line word="LET’S" positions={[0, 55, 113, 175, 197]} />
        <Line word="TALK" positions={[287, 331, 401, 455]} />
      </svg>
    </h2>
  );
}

// MagLingo content — every fact and explanation referenced directly to the SPH3U Unit 4 PDFs in /electro:
//   - 4.8_Magnetism.pdf
//   - 08 - Magnetism POWERPOINT.pdf
//   - 4.9 Electromagnetism.pdf
//   - 08b - Magnetic Fields Produced by Conductors POWERPOINT.pdf
//   - 09 - Applications of Electromagnetism - Worksheet.pdf
//   - 4.10 The Motor Principle.pdf
//   - 4.11_DC Motor.pdf
//   - 4.12_Faraday and Lenz.pdf
//   - 4.13 - Generators.pdf
//   - 4.14 - Transformers.pdf
//   - Review Extra RHR.pdf
//
// RHR #3 convention verified against "Review Extra RHR.pdf":
//   Right hand: Thumb = B (N -> S), Index = I (+ -> -), Middle = F
//   Left hand for electrons / negative charges (i.e., -(B x I))

const SVG = {
  mascot(mood = "happy") {
    const eyes =
      mood === "cheer"
        ? `<path d="M35 54 Q40 48 45 54" stroke="#2A2F4F" stroke-width="3.5" fill="none" stroke-linecap="round"/>
           <path d="M63 54 Q68 48 73 54" stroke="#2A2F4F" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
        : mood === "oops"
        ? `<path d="M35 49 L44 58 M44 49 L35 58" stroke="#2A2F4F" stroke-width="3.2" stroke-linecap="round"/>
           <path d="M64 49 L73 58 M73 49 L64 58" stroke="#2A2F4F" stroke-width="3.2" stroke-linecap="round"/>`
        : mood === "think"
        ? `<circle cx="40" cy="52" r="4" fill="#2A2F4F"/><circle cx="68" cy="52" r="4" fill="#2A2F4F"/>
           <circle cx="41.5" cy="50.5" r="1.4" fill="#fff"/><circle cx="69.5" cy="50.5" r="1.4" fill="#fff"/>`
        : `<circle cx="40" cy="53" r="4.2" fill="#2A2F4F"/><circle cx="68" cy="53" r="4.2" fill="#2A2F4F"/>
           <circle cx="41.5" cy="51.5" r="1.5" fill="#fff"/><circle cx="69.5" cy="51.5" r="1.5" fill="#fff"/>`;
    const mouth =
      mood === "cheer"
        ? `<path d="M45 63 Q54 74 63 63 Z" fill="#FF4B6E" stroke="#2A2F4F" stroke-width="2.5" stroke-linejoin="round"/>`
        : mood === "oops"
        ? `<circle cx="54" cy="66" r="5" fill="#2A2F4F"/>`
        : mood === "think"
        ? `<path d="M48 65 Q54 63 60 66" stroke="#2A2F4F" stroke-width="3" fill="none" stroke-linecap="round"/>`
        : `<path d="M45 63 Q54 72 63 63" stroke="#2A2F4F" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    const spark =
      mood === "cheer"
        ? `<path d="M84 18 L76 30 H83 L79 40" stroke="#FFC800" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
           <circle cx="22" cy="24" r="4" fill="#58CC02"/><circle cx="90" cy="48" r="3.5" fill="#FF6B9D"/>`
        : `<path d="M58 12 L50 25 H58 L52 36" stroke="#FFC800" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 108 100" xmlns="http://www.w3.org/2000/svg">
      ${spark}
      <rect x="14" y="34" width="40" height="44" rx="14" fill="#FF6B9D" stroke="#2A2F4F" stroke-width="4"/>
      <rect x="54" y="34" width="40" height="44" rx="14" fill="#1CB0F6" stroke="#2A2F4F" stroke-width="4"/>
      <rect x="38" y="34" width="16" height="44" fill="#FF6B9D"/>
      <rect x="54" y="34" width="16" height="44" fill="#1CB0F6"/>
      <line x1="14" y1="34" x2="94" y2="34" stroke="none"/>
      <rect x="14" y="34" width="80" height="44" rx="14" fill="none" stroke="#2A2F4F" stroke-width="4"/>
      <line x1="54" y1="34" x2="54" y2="78" stroke="#2A2F4F" stroke-width="3"/>
      <text x="26" y="49" font-size="11" font-weight="900" fill="#fff" opacity="0.85">N</text>
      <text x="75" y="49" font-size="11" font-weight="900" fill="#fff" opacity="0.85">S</text>
      <ellipse cx="32" cy="63" rx="5.5" ry="3.2" fill="#FF9FC2" opacity="0.9"/>
      <ellipse cx="76" cy="63" rx="5.5" ry="3.2" fill="#9EE2FF" opacity="0.9"/>
      ${eyes}${mouth}
      <line x1="38" y1="78" x2="36" y2="89" stroke="#2A2F4F" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="70" y1="78" x2="72" y2="89" stroke="#2A2F4F" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`;
  },

  domains(aligned = true) {
    const arrows = aligned
      ? [[55,52,0],[105,52,0],[155,52,0],[205,52,0],[55,95,0],[105,95,0],[155,95,0],[205,95,0]]
      : [[55,52,35],[105,52,190],[155,52,-45],[205,52,110],[55,95,-120],[105,95,60],[155,95,180],[205,95,-20]];
    const items = arrows.map(([x,y,a]) =>
      `<g transform="translate(${x},${y}) rotate(${a})">
        <line x1="-14" y1="0" x2="10" y2="0" stroke="${aligned ? "#58CC02" : "#FF6B9D"}" stroke-width="4.5" stroke-linecap="round"/>
        <polygon points="15,0 6,-6 6,6" fill="${aligned ? "#58CC02" : "#FF6B9D"}"/>
      </g>`
    ).join("");
    return `<svg viewBox="0 0 260 135" width="260">
      <rect x="20" y="22" width="220" height="100" rx="18" fill="#fff" stroke="#2A2F4F" stroke-width="3.5"/>
      <text x="130" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#2A2F4F">${aligned ? "Aligned Domains → Strong Magnet!" : "Random Domains → Not Magnetized"}</text>
      ${items}
    </svg>`;
  },

  barField() {
    return `<svg viewBox="0 0 320 155" width="320">
      <path d="M95 58 C60 10, 260 10, 225 58" fill="none" stroke="#1CB0F6" stroke-width="3"/>
      <path d="M95 97 C60 145, 260 145, 225 97" fill="none" stroke="#1CB0F6" stroke-width="3"/>
      <path d="M95 77 C20 20, 300 20, 225 77" fill="none" stroke="#8AD8FF" stroke-width="2.5" stroke-dasharray="6 5"/>
      <polygon points="168,21 156,14 156,28" fill="#1CB0F6"/>
      <polygon points="168,134 156,127 156,141" fill="#1CB0F6"/>
      <rect x="92" y="54" width="68" height="46" rx="8" fill="#FF6B9D" stroke="#2A2F4F" stroke-width="3.5"/>
      <rect x="160" y="54" width="68" height="46" rx="8" fill="#1CB0F6" stroke="#2A2F4F" stroke-width="3.5"/>
      <text x="126" y="83" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">N</text>
      <text x="194" y="83" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">S</text>
      <text x="160" y="150" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6B728E">Outside: N → S  |  Inside: S → N</text>
    </svg>`;
  },

  polesPair(left = "N", right = "S", showAnswer = true) {
    const lc = left === "N" ? "#FF6B9D" : "#1CB0F6";
    const rc = right === "N" ? "#FF6B9D" : "#1CB0F6";
    const attract = left !== right;
    const mid = !showAnswer
      ? `<text x="150" y="85" text-anchor="middle" font-size="24" font-weight="900" fill="#9AA5B4">?</text>`
      : attract
      ? `<line x1="112" y1="62" x2="188" y2="62" stroke="#58CC02" stroke-width="3.5"/>
         <line x1="112" y1="78" x2="188" y2="78" stroke="#58CC02" stroke-width="3.5"/>
         <line x1="112" y1="94" x2="188" y2="94" stroke="#58CC02" stroke-width="3.5"/>
         <text x="150" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#46A302">ATTRACT! →←</text>`
      : `<path d="M112 64 Q142 64 142 36" fill="none" stroke="#FF4B4B" stroke-width="3.5"/>
         <path d="M188 64 Q158 64 158 36" fill="none" stroke="#FF4B4B" stroke-width="3.5"/>
         <path d="M112 92 Q142 92 142 120" fill="none" stroke="#FF4B4B" stroke-width="3.5"/>
         <path d="M188 92 Q158 92 158 120" fill="none" stroke="#FF4B4B" stroke-width="3.5"/>
         <text x="150" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#D62F2F">REPEL! ←→</text>`;
    return `<svg viewBox="0 0 300 132" width="300">
      <rect x="26" y="54" width="84" height="48" rx="10" fill="${lc}" stroke="#2A2F4F" stroke-width="3.5"/>
      <text x="68" y="85" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">${left}</text>
      <rect x="190" y="54" width="84" height="48" rx="10" fill="${rc}" stroke="#2A2F4F" stroke-width="3.5"/>
      <text x="232" y="85" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">${right}</text>
      ${mid}
    </svg>`;
  },

  wireSymbol(mode = "out") {
    const isOut = mode === "out";
    const sym = isOut
      ? `<circle cx="150" cy="70" r="18" fill="#fff" stroke="#2A2F4F" stroke-width="4"/>
         <circle cx="150" cy="70" r="5.5" fill="#FF6B9D"/>`
      : `<circle cx="150" cy="70" r="18" fill="#fff" stroke="#2A2F4F" stroke-width="4"/>
         <line x1="139" y1="59" x2="161" y2="81" stroke="#FF6B9D" stroke-width="4.5" stroke-linecap="round"/>
         <line x1="161" y1="59" x2="139" y2="81" stroke="#FF6B9D" stroke-width="4.5" stroke-linecap="round"/>`;
    const arrow = isOut
      ? `<polygon points="150,24 140,34 150,38" fill="#1CB0F6"/>`
      : `<polygon points="150,24 160,34 150,38" fill="#1CB0F6"/>`;
    return `<svg viewBox="0 0 300 140" width="300">
      <circle cx="150" cy="70" r="44" fill="none" stroke="#1CB0F6" stroke-width="3.5" stroke-dasharray="8 6"/>
      ${arrow}
      ${sym}
      <text x="150" y="132" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2A2F4F">${isOut ? "⊙ Out of page → CCW field" : "⊗ Into page → CW field"}</text>
    </svg>`;
  },

  solenoid(leftPole = "N", rightPole = "S") {
    return `<svg viewBox="0 0 320 140" width="320">
      <rect x="78" y="48" width="164" height="44" rx="10" fill="#DCE5F2" stroke="#2A2F4F" stroke-width="3"/>
      <path d="M92 40 C92 22, 114 22, 114 98 M124 40 C124 22, 146 22, 146 98 M156 40 C156 22, 178 22, 178 98 M188 40 C188 22, 210 22, 210 98" fill="none" stroke="#FFC800" stroke-width="6" stroke-linecap="round"/>
      <circle cx="52" cy="70" r="22" fill="${leftPole === "N" ? "#FF6B9D" : "#1CB0F6"}" stroke="#2A2F4F" stroke-width="3"/>
      <text x="52" y="77" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">${leftPole}</text>
      <circle cx="268" cy="70" r="22" fill="${rightPole === "N" ? "#FF6B9D" : "#1CB0F6"}" stroke="#2A2F4F" stroke-width="3"/>
      <text x="268" y="77" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">${rightPole}</text>
      <text x="160" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="#6B728E">Coiled wire (solenoid) + iron core = electromagnet</text>
    </svg>`;
  },

  relayDiagram() {
    return `<svg viewBox="0 0 320 145" width="320">
      <rect x="20" y="25" width="120" height="95" rx="16" fill="#EEF9FF" stroke="#1CB0F6" stroke-width="3"/>
      <text x="80" y="45" text-anchor="middle" font-size="12" font-weight="900" fill="#0B6FA4">Circuit 1 (Low I)</text>
      <rect x="52" y="60" width="56" height="24" rx="6" fill="#CFD8E3" stroke="#2A2F4F" stroke-width="2.5"/>
      <text x="80" y="76" text-anchor="middle" font-size="9.5" font-weight="900" fill="#2A2F4F">Soft Iron</text>
      <text x="80" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#2A2F4F">Electromagnet</text>
      <line x1="142" y1="72" x2="178" y2="72" stroke="#FFC800" stroke-width="5" stroke-dasharray="5 4"/>
      <polygon points="182,72 172,66 172,78" fill="#FFC800"/>
      <rect x="184" y="25" width="116" height="95" rx="16" fill="#FFF0F6" stroke="#FF6B9D" stroke-width="3"/>
      <text x="242" y="45" text-anchor="middle" font-size="12" font-weight="900" fill="#C2255C">Circuit 2 (Switch)</text>
      <circle cx="216" cy="75" r="7" fill="#fff" stroke="#2A2F4F" stroke-width="3"/>
      <circle cx="268" cy="75" r="7" fill="#fff" stroke="#2A2F4F" stroke-width="3"/>
      <line x1="223" y1="72" x2="263" y2="62" stroke="#2A2F4F" stroke-width="4" stroke-linecap="round"/>
      <text x="242" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#2A2F4F">Pulls switch shut!</text>
    </svg>`;
  },

  rhrBadge() {
    return `<svg viewBox="0 0 320 148" width="320">
      <rect x="16" y="14" width="288" height="120" rx="20" fill="#FFF5FA" stroke="#FF6B9D" stroke-width="3"/>
      <g font-weight="900" font-size="14" fill="#2A2F4F">
        <rect x="34" y="34" width="252" height="24" rx="10" fill="#FFE3EE"/>
        <text x="48" y="51">👍 Thumb  →  B-field (N → S)</text>
        <rect x="34" y="64" width="252" height="24" rx="10" fill="#E3F5FF"/>
        <text x="48" y="81">☝️ Index   →  Current I (+ → −)</text>
        <rect x="34" y="94" width="252" height="24" rx="10" fill="#E8FCD3"/>
        <text x="48" y="111">🖕 Middle →  FORCE (F)</text>
      </g>
    </svg>`;
  },

  rhrProblem(nPoleText, iText, fText = "?") {
    return `<svg viewBox="0 0 320 132" width="320">
      <rect x="12" y="16" width="90" height="96" rx="16" fill="#E3F5FF" stroke="#1CB0F6" stroke-width="3"/>
      <text x="57" y="42" text-anchor="middle" font-size="11" font-weight="900" fill="#0B6FA4">B-FIELD</text>
      <text x="57" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="#2A2F4F">${nPoleText}</text>
      <rect x="115" y="16" width="90" height="96" rx="16" fill="#FFF9DB" stroke="#FFC800" stroke-width="3"/>
      <text x="160" y="42" text-anchor="middle" font-size="11" font-weight="900" fill="#A06B00">CURRENT</text>
      <text x="160" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="#2A2F4F">${iText}</text>
      <rect x="218" y="16" width="90" height="96" rx="16" fill="#E8FCD3" stroke="#58CC02" stroke-width="3"/>
      <text x="263" y="42" text-anchor="middle" font-size="11" font-weight="900" fill="#2B7500">FORCE</text>
      <text x="263" y="78" text-anchor="middle" font-size="18" font-weight="900" fill="#2A2F4F">${fText}</text>
    </svg>`;
  },

  commutator(type = "split") {
    const rings =
      type === "split"
        ? `<path d="M126 52 A28 28 0 0 0 126 98" fill="none" stroke="#FFC800" stroke-width="10" stroke-linecap="round"/>
           <path d="M194 52 A28 28 0 0 1 194 98" fill="none" stroke="#1CB0F6" stroke-width="10" stroke-linecap="round"/>
           <text x="160" y="132" text-anchor="middle" font-size="12.5" font-weight="900" fill="#2A2F4F">Split-Ring Commutator → DC (flips every ½ turn)</text>`
        : `<circle cx="145" cy="74" r="24" fill="none" stroke="#FFC800" stroke-width="8"/>
           <circle cx="178" cy="74" r="24" fill="none" stroke="#1CB0F6" stroke-width="8"/>
           <text x="160" y="132" text-anchor="middle" font-size="12.5" font-weight="900" fill="#2A2F4F">Slip Rings (2 solid rings) → AC Generator</text>`;
    return `<svg viewBox="0 0 320 145" width="320">
      <rect x="64" y="65" width="30" height="18" rx="4" fill="#555"/>
      <rect x="226" y="65" width="30" height="18" rx="4" fill="#555"/>
      ${rings}
      <text x="79" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6B728E">Brush</text>
      <text x="241" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6B728E">Brush</text>
    </svg>`;
  },

  faradayCoil(moving = true) {
    return `<svg viewBox="0 0 320 138" width="320">
      <rect x="30" y="48" width="44" height="36" rx="7" fill="#1CB0F6" stroke="#2A2F4F" stroke-width="3"/>
      <rect x="74" y="48" width="44" height="36" rx="7" fill="#FF6B9D" stroke="#2A2F4F" stroke-width="3"/>
      <text x="52" y="72" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">S</text>
      <text x="96" y="72" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">N</text>
      ${moving ? `<line x1="126" y1="66" x2="156" y2="66" stroke="#58CC02" stroke-width="5"/><polygon points="162,66 150,58 150,74" fill="#58CC02"/>` : `<text x="144" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#FF4B4B">v = 0</text>`}
      <rect x="174" y="42" width="110" height="48" rx="10" fill="#F0F5FA" stroke="#2A2F4F" stroke-width="3"/>
      <path d="M188 38 C188 20, 206 20, 206 96 M216 38 C216 20, 234 20, 234 96 M244 38 C244 20, 262 20, 262 96" fill="none" stroke="#FFC800" stroke-width="5.5" stroke-linecap="round"/>
      <text x="160" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#2A2F4F">${moving ? "Moving magnet → Induced current!" : "Stationary magnet → NO current induced"}</text>
    </svg>`;
  },

  transformer(step = "up") {
    const pTurns = step === "up" ? 3 : 6;
    const sTurns = step === "up" ? 6 : 3;
    const drawCoils = (x, n, color) =>
      Array.from({ length: n }, (_, i) => {
        const y = 38 + i * (58 / n);
        return `<line x1="${x}" y1="${y}" x2="${x + 28}" y2="${y + 4}" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
      }).join("");
    return `<svg viewBox="0 0 420 158" width="420">
      <rect x="138" y="20" width="144" height="86" rx="14" fill="none" stroke="#9AA5B4" stroke-width="18"/>
      <rect x="138" y="20" width="144" height="86" rx="14" fill="none" stroke="#2A2F4F" stroke-width="2.5"/>
      ${drawCoils(124, pTurns, "#FF6B9D")}
      ${drawCoils(268, sTurns, "#1CB0F6")}
      <text x="112" y="66" text-anchor="end" font-size="11.5" font-weight="900" fill="#C2255C">Primary</text>
      <text x="308" y="66" text-anchor="start" font-size="11.5" font-weight="900" fill="#0B6FA4">Secondary</text>
      <text x="210" y="142" text-anchor="middle" font-size="10.5" font-weight="900" fill="#2A2F4F">${step === "up" ? "Step-Up: MORE secondary turns → Higher V, Lower I" : "Step-Down: FEWER secondary turns → Lower V, Higher I"}</text>
    </svg>`;
  }
};

// Every regular lesson alternates: LEARN -> QUIZ -> LEARN -> QUIZ -> LEARN -> QUIZ -> LEARN -> QUIZ
const UNITS = [
  { id: 1, title: "Unit 1 · Magnets & Fields", ref: "4.8 & 08", color: "linear-gradient(135deg,#1cb0f6,#3dc8ff)" },
  { id: 2, title: "Unit 2 · Electricity Makes Magnetism", ref: "4.9 & 08b", color: "linear-gradient(135deg,#b57bff,#d19eff)" },
  { id: 3, title: "Unit 3 · Applications & Force (RHR #3)", ref: "09, 4.10 & Extra RHR", color: "linear-gradient(135deg,#ff6b9d,#ff93b7)" },
  { id: 4, title: "Unit 4 · Loops & DC Motors", ref: "4.10 & 4.11", color: "linear-gradient(135deg,#58cc02,#84e239)" },
  { id: 5, title: "Unit 5 · Faraday & Lenz's Law", ref: "4.12", color: "linear-gradient(135deg,#ff9f1c,#ffc800)" },
  { id: 6, title: "Unit 6 · Generators & Transformers", ref: "4.13 & 4.14", color: "linear-gradient(135deg,#00b4d8,#58cc02)" }
];

const LESSONS = [
  // ---- LESSON 1 ----
  {
    id: "l1", unit: 1, type: "lesson", icon: "🧲", title: "Magnet Basics & Domains", ref: "4.8, 08",
    steps: [
      { kind: "learn", title: "What Makes a Magnet?", src: "4.8_Magnetism.pdf & 08 PowerPoint", diagram: SVG.domains(true),
        body: "According to <strong>08 - Magnetism POWERPOINT.pdf</strong> (slides 2 & 13–15), magnetism is the force of attraction or repulsion caused by the arrangement of a material's atoms—specifically its <strong>moving/spinning electrons</strong>. In most materials, those tiny magnetic fields cancel each other out. In magnetic materials, billions of atoms group into microscopic crystal regions called <strong>magnetic domains</strong> whose electron spins align in the same direction (<strong>4.8_Magnetism.pdf</strong>, p. 1).",
        tip: "From 08 PowerPoint (slide 3): the word 'magnet' comes from the ancient Greek city of Magnesia, where natural magnets called <strong>lodestones</strong> (magnetite, Fe₃O₄) were found. Pliny the Elder (23–79 AD) even wrote about a magnetic hill near the river Indus." },
      { kind: "quiz", src: "4.8, 08b", prompt: "What is a tiny region where atomic electron spins point the same way?",
        diagram: SVG.domains(true),
        options: ["Magnetic domain", "Galvanometer", "Commutator", "Solenoid"], answer: 0,
        explain: "In 4.8_Magnetism.pdf (p. 1) and 08 PowerPoint (slide 14), magnetic domains are tiny crystal regions (often billions of atoms) with aligned electron spins." },

      { kind: "learn", title: "Ferromagnetic Materials", src: "4.8_Magnetism.pdf & 08b PowerPoint",
        body: "<strong>4.8_Magnetism.pdf</strong> (p. 1) defines a <strong>ferromagnetic material</strong> as a material that can be magnetized and will be attracted to a magnet even when it is not magnetized yet. Both <strong>4.8</strong> and <strong>08b</strong> (slide 19) give the same big three examples: <strong>Iron, Nickel, and Cobalt</strong> (and their alloys). When placed inside an external magnetic field, their domains tend to line up in the same direction, turning them into induced magnets.",
        tip: "Bonus classification from 08b PowerPoint (slide 19): <strong>paramagnetic</strong> materials (oxygen, aluminum) only strengthen a field by a barely measurable amount, while <strong>diamagnetic</strong> materials (copper, silver, water) cause a very slight decrease." },
      { kind: "quiz", src: "4.8", prompt: "Which three metals are ferromagnetic in your lesson notes?",
        options: ["Iron, Nickel, Cobalt", "Gold, Silver, Copper", "Aluminum, Lead, Zinc", "Copper, Iron, Tin"], answer: 0,
        explain: "4.8_Magnetism.pdf (p. 1) and 08b PowerPoint (slide 19) both list Iron, Nickel, and Cobalt as the ferromagnetic metals." },

      { kind: "learn", title: "Law of Magnetic Poles (No Monopoles!)", src: "4.8_Magnetism.pdf & 08 PowerPoint", diagram: SVG.polesPair("N", "S"),
        body: "<strong>4.8_Magnetism.pdf</strong> (p. 1) states that magnetic poles act just like electric charges: <strong>opposite poles attract</strong> (North attracts South) and <strong>like poles repel</strong> (North repels North, South repels South). <strong>08 PowerPoint</strong> (slides 5–7) adds that a North-seeking pole is called the North pole, a South-seeking pole is the South pole, and <strong>no monopoles are allowed</strong>—if you break a bar magnet in half, each piece is still a complete dipole with both a N and S pole.",
        tip: "Practice Q6 in 4.8_Magnetism.pdf asks whether breaking a magnet supports or refutes domain theory: it <strong>supports</strong> it, because every smaller piece still contains aligned domains with a N end and S end!" },
      { kind: "quiz", src: "4.8", prompt: "What happens between these two poles?",
        diagram: SVG.polesPair("N", "N", false),
        options: ["They repel each other", "They attract each other", "Nothing happens", "They cancel out"], answer: 0,
        explain: "By the Law of Magnetic Poles in 4.8_Magnetism.pdf (p. 1), like poles (N and N) repel each other!" },

      { kind: "learn", title: "Demagnetization, Saturation & Curie Point", src: "4.8_Magnetism.pdf & 08b PowerPoint", diagram: SVG.domains(false),
        body: "Because magnetism depends on lined-up domains, anything that shakes those domains loose weakens the magnet. <strong>08 PowerPoint</strong> (slide 15), <strong>08b</strong> (slide 5), and <strong>4.8_Magnetism.pdf</strong> (p. 4 Q4–5) explain that <strong>dropping, hammering repeatedly, or heating</strong> a magnet knocks its domains out of alignment (<strong>demagnetization</strong>). Conversely, once every domain is already aligned, the magnet has reached <strong>magnetic saturation</strong> and cannot get any stronger.",
        tip: "From 08b PowerPoint (slide 5): the <strong>Curie point</strong> is the specific temperature at which a substance completely loses its magnetic properties (different for each material). You can also magnetize a paper clip by stroking it repeatedly in one direction with a magnet (slide 3)!" },
      { kind: "quiz", src: "4.8", prompt: "Why does dropping or heating a magnetized screwdriver weaken it?",
        options: ["It knocks the magnetic domains out of alignment", "It aligns the domains even further", "It flips the N and S poles permanently", "It increases magnetic saturation"], answer: 0,
        explain: "As noted in 4.8_Magnetism.pdf (p. 4) and 08 PowerPoint (slide 15), heat or shock reorganizes the domains so they are no longer lined up." }
    ]
  },

  // ---- LESSON 2 ----
  {
    id: "l2", unit: 1, type: "lesson", icon: "🧭", title: "Magnetic Field Lines", ref: "4.8, 08",
    steps: [
      { kind: "learn", title: "What Is a Magnetic Field (B)?", src: "4.8_Magnetism.pdf & 08 PowerPoint", diagram: SVG.barField(),
        body: "Magnetic attraction and repulsion act at a distance—it is a <strong>non-contact force</strong>. <strong>4.8_Magnetism.pdf</strong> (p. 2) defines a magnetic field (<strong>B⃗</strong>) as a <strong>three-dimensional area of space</strong> surrounding a magnet that applies a force on other ferrous materials. We draw invisible <strong>magnetic field lines</strong> to map its 3D structure. By convention (<strong>4.8</strong> p. 2 & <strong>08</strong> slide 11), field lines form <strong>closed loops</strong> pointing <strong>N → S outside</strong> the magnet and <strong>S → N inside</strong> the magnet.",
        tip: "Think of field lines as a 3D map, not just flat drawings on paper. 08 PowerPoint (slide 8) describes them using an ideal 3D compass needle that is free to turn in any direction." },
      { kind: "quiz", src: "4.8", prompt: "Which way do magnetic field lines point OUTSIDE a bar magnet?",
        diagram: SVG.barField(),
        options: ["From North to South", "From South to North", "In random zig-zags", "Straight outward forever"], answer: 0,
        explain: "4.8_Magnetism.pdf (p. 2) and 08 PowerPoint (slide 11): field lines go N → S outside the magnet and S → N inside it." },

      { kind: "learn", title: "Spacing, Strength & Never Crossing", src: "4.8_Magnetism.pdf & 08 PowerPoint",
        body: "<strong>4.8_Magnetism.pdf</strong> (p. 2) and <strong>08 PowerPoint</strong> (slide 11) list three key rules for magnetic field lines:<br>1. Lines <strong>never cross</strong> one another.<br>2. <strong>Spacing shows strength:</strong> closer/denser lines mean a stronger field; farther apart lines mean a weaker field.<br>3. Outside the magnet, lines are densest (strongest) near the <strong>two poles</strong>, and weaker at the middle and as you move farther away.",
        tip: "From 08 PowerPoint (slide 11): the field lines are actually closest together of all <strong>within the magnet itself</strong>, because every loop squeezes back through it!" },
      { kind: "quiz", src: "4.8, 08b", prompt: "Where is a bar magnet's magnetic field the STRONGEST?",
        options: ["Near the two poles (lines closest)", "Right in the middle of the bar", "Far away from the magnet", "Everywhere equally"], answer: 0,
        explain: "4.8_Magnetism.pdf (p. 2): field lines are closest together (densest) near the two poles, so the field is strongest there." },

      { kind: "learn", title: "Compasses Follow the Field", src: "4.8_Magnetism.pdf & 08 PowerPoint",
        body: "<strong>4.8_Magnetism.pdf</strong> (p. 3) states that a compass needle <strong>always lines up in the direction of the magnetic field lines</strong> around a magnet. <strong>08 PowerPoint</strong> (slide 9) specifies that the <strong>north end</strong> of the compass needle points along the direction of the field—so outside a bar magnet, it points away from North and toward South.",
        tip: "History from 08 PowerPoint (slide 4): as early as 121 AD, Chinese navigators knew a magnetized iron rod hung from a string aligned north–south, using magnets for navigation by the 11th century!" },
      { kind: "quiz", src: "4.8", prompt: "If you place a compass near the North pole of a bar magnet, which way does its north needle point?",
        options: ["Away from the North pole (along the field lines)", "Directly toward the North pole", "Perpendicular to the field lines", "Back and forth between N and S continuously"], answer: 0,
        explain: "In 4.8_Magnetism.pdf (p. 3) and 08 PowerPoint (slide 9), the north end of a compass needle aligns with the field lines, which exit the North pole." },

      { kind: "learn", title: "Attracting Fields & Earth's Magnetosphere", src: "4.8_Magnetism.pdf & 08 PowerPoint", diagram: SVG.polesPair("N", "S"),
        body: "Between <strong>opposite poles (N & S)</strong>, field lines connect directly across, pulling the magnets together. Between <strong>like poles (N & N)</strong>, lines curve away and never cross, pushing them apart (<strong>4.8</strong> p. 3). On a planetary scale (<strong>08</strong> slides 17–23), <strong>Earth is a giant magnet</strong>: flowing molten iron and nickel inside its rotating core create electrical currents that generate Earth's field (and its magnetic poles even flip roughly every half-million years!).",
        tip: "Bonus from 08 PowerPoint (slides 20–23): charged particles from the <strong>solar wind</strong> spiral along Earth's magnetic field lines in the <strong>Van Allen Belts</strong> and strike the magnetosphere to create the <strong>Aurora Borealis</strong> (North) and <strong>Aurora Australis</strong> (South)." },
      { kind: "quiz", src: "08, 4.8", prompt: "According to 08 PowerPoint, what does the spacing between magnetic field lines indicate?",
        options: ["The relative strength of the magnetic force", "The temperature of the magnet", "The number of electrons lost", "Whether the magnet is natural or synthetic"], answer: 0,
        explain: "08 PowerPoint (slide 11): closely spaced (denser) lines indicate a stronger magnetic field; spread-out lines indicate a weaker field." }
    ]
  },

  // ---- CHECKPOINT 1 ----
  {
    id: "cp1", unit: 1, type: "checkpoint", icon: "⭐", title: "Checkpoint Test 1", ref: "Lessons 1–2",
    pool: ["l1", "l2"], count: 6
  },

  // ---- LESSON 3 ----
  {
    id: "l3", unit: 2, type: "lesson", icon: "⭕", title: "Oersted & Wire Symbols", ref: "4.9, 08b",
    steps: [
      { kind: "learn", title: "Oersted's Accidental Discovery", src: "4.9 Electromagnetism.pdf & 08b PowerPoint",
        body: "For centuries, people suspected electricity and magnetism were related, but nobody proved it until <strong>1819</strong>. While lecturing at the University of Copenhagen (<strong>08b</strong> slide 7), Danish physicist <strong>Hans Christian Oersted</strong> accidentally placed a compass close to a current-carrying wire and noticed the needle swung <strong>nearly perpendicular</strong> to the wire! This established the <strong>Principle of Electromagnetism</strong>: whenever electric current moves through a conductor, it creates a magnetic field around it (<strong>08b</strong> slide 8).",
        tip: "From 4.9 Electromagnetism.pdf (p. 1): the magnetic field lines form <strong>concentric circles</strong> around a straight conductor, and reversing the current reverses the direction of those circles." },
      { kind: "quiz", src: "4.9", prompt: "What shape is the magnetic field around a straight current-carrying wire?",
        options: ["Concentric circles around the wire", "Straight parallel lines beside it", "A single line pointing N", "Two separate squares"], answer: 0,
        explain: "4.9 Electromagnetism.pdf (p. 1) and 08b PowerPoint (slide 9): a straight current-carrying conductor produces concentric circular magnetic field lines." },

      { kind: "learn", title: "3D Direction Symbols", src: "4.9 Electromagnetism.pdf", diagram: SVG.wireSymbol("out"),
        body: "<strong>4.9 Electromagnetism.pdf</strong> (p. 2) lists six standard symbols so we can draw 3D directions on flat paper:<br>• <code>←</code> left · <code>→</code> right · <code>↑</code> up the page · <code>↓</code> down the page<br>• <strong><code>⊙</code> (dot)</strong> = out of the page (towards you)<br>• <strong><code>⊗</code> (cross)</strong> = into the page (away from you)",
        tip: "Easy arrow trick: picture an arrow flying through your page. Coming AT you = you see the pointy tip (dot <code>⊙</code>). Going AWAY from you = you see the tail feathers (cross <code>⊗</code>)." },
      { kind: "quiz", src: "4.9", prompt: "What does the symbol ⊗ mean?",
        diagram: SVG.wireSymbol("in"),
        options: ["Into the page (away from you)", "Out of the page (toward you)", "Zero magnetic field", "North pole only"], answer: 0,
        explain: "4.9 Electromagnetism.pdf (p. 2): ⊗ represents into the page (away from you), like the back feathers of an arrow." },

      { kind: "learn", title: "RHR #1 — Straight Conductor", src: "4.9 Electromagnetism.pdf & 08b PowerPoint",
        body: "<strong>08b PowerPoint</strong> (slide 10) gives the exact wording for <strong>Right-Hand Rule #1</strong>:<br>\"If a straight conductor is held in the <strong>right hand</strong> with the right <strong>thumb</strong> pointing in the direction of the electric current (<strong>I</strong>), the <strong>curled fingers</strong> will point in the direction of the magnetic field lines (<strong>B</strong>).\"",
        tip: "Point your right thumb straight out of the page (<code>⊙</code>) at your face—watch your curled fingers wrap <strong>counter-clockwise (CCW)</strong> around your thumb!" },
      { kind: "quiz", src: "4.9", prompt: "Current points OUT of the page (⊙). Which way do the magnetic field circles go?",
        diagram: SVG.wireSymbol("out"),
        options: ["Counter-clockwise (CCW)", "Clockwise (CW)", "Straight upward", "There is no field"], answer: 0,
        explain: "Using RHR #1 from 08b (slide 10): thumb pointing out of the page (⊙) makes your right-hand fingers curl counter-clockwise (CCW)." },

      { kind: "learn", title: "Checking Into-the-Page Current (⊗)", src: "4.9 Electromagnetism.pdf & 08b PowerPoint", diagram: SVG.wireSymbol("in"),
        body: "Flip your hand so your right thumb points <strong>INTO the page (<code>⊗</code>)</strong> away from you. Your curled fingers now wrap <strong>clockwise (CW)</strong>. Remember from <strong>4.8</strong>: a compass placed at any point on one of those circles lines up tangent to the circle, pointing in the same CW direction.",
        tip: "Bonus from 08b PowerPoint (slide 11): two parallel current-carrying wires interact with each other's magnetic fields, so they can attract or repel!" },
      { kind: "quiz", src: "4.9", prompt: "Current points INTO the page (⊗). Which way do the magnetic field circles go?",
        diagram: SVG.wireSymbol("in"),
        options: ["Clockwise (CW)", "Counter-clockwise (CCW)", "Out of the page", "Alternating randomly"], answer: 0,
        explain: "Using RHR #1: right thumb into the page (⊗) → curled fingers wrap clockwise (CW)." }
    ]
  },

  // ---- LESSON 4 ----
  {
    id: "l4", unit: 2, type: "lesson", icon: "🌀", title: "Solenoids & Electromagnets", ref: "4.9, 08b",
    steps: [
      { kind: "learn", title: "From Loop to Solenoid", src: "4.9 Electromagnetism.pdf & 08b PowerPoint", diagram: SVG.solenoid("N", "S"),
        body: "<strong>08b PowerPoint</strong> (slides 13–14) explains how to intensify the weak magnetic field of a straight wire: bend it into a loop to concentrate the field, and then wind <strong>many loops close together</strong> to make a coil called a <strong>solenoid</strong>. Because each loop's field adds together, a solenoid with current flowing through it produces a magnetic field just like a <strong>bar magnet</strong>—with a North and South pole (<strong>4.9</strong> p. 3).",
        tip: "When combined with an electrical switch, this creates an <strong>electromagnet</strong>: defined in 4.9 (p. 4) as an electrically powered bar magnet composed of a solenoid that can be turned on and off." },
      { kind: "quiz", src: "4.9", prompt: "The magnetic field of a current-carrying solenoid is most similar to:",
        diagram: SVG.solenoid("N", "S"),
        options: ["A bar magnet", "A single compass needle", "Two repelling charges", "A flat sheet of paper"], answer: 0,
        explain: "4.9 Electromagnetism.pdf (p. 3): a solenoid produces a magnetic field similar to that of a bar magnet, with N and S poles." },

      { kind: "learn", title: "RHR #2 — For a Coil / Solenoid", src: "4.9 Electromagnetism.pdf & 08b PowerPoint",
        body: "<strong>08b PowerPoint</strong> (slide 15) gives the exact rule for coils (<strong>RHR #2</strong>):<br>\"If a coil is grasped in the <strong>right hand</strong> with the <strong>curled fingers</strong> representing the direction of electric current, the <strong>thumb</strong> points in the direction of the magnetic field <strong>inside</strong> the coil.\"<br>Since field lines run S → N inside a magnet, your thumb points directly to the <strong>North (N) pole</strong>!",
        tip: "Common mistake: trace carefully which side of the coil the wire wraps in FRONT of vs. BEHIND, so your fingers curl the right way!" },
      { kind: "quiz", src: "4.9", prompt: "When using RHR #2 on a solenoid, what does your THUMB point toward?",
        options: ["The North (N) pole", "The South (S) pole", "The force direction", "The battery terminal"], answer: 0,
        explain: "From 08b PowerPoint (slide 15): curled fingers follow current I, and thumb points along the inside field—toward the North (N) pole." },

      { kind: "learn", title: "3 Factors & Core Permeability", src: "4.9 Electromagnetism.pdf & 08b PowerPoint",
        body: "Both <strong>4.9</strong> (p. 4) and <strong>08b</strong> (slide 17) list the exact <strong>3 factors</strong> that control a solenoid's magnetic field strength:<br>1. <strong>Current in the coil:</strong> stronger current → greater concentration of field lines in the core.<br>2. <strong>Number of loops/turns:</strong> more loops → stronger field (it is the sum of each loop's field).<br>3. <strong>Type of core material:</strong> adding a ferromagnetic core (like iron) turns the core itself into an induced magnet!",
        tip: "From 08b PowerPoint (slide 18): the factor by which a core material boosts the coil's magnetic field strength is called its <strong>relative magnetic permeability</strong>. Iron gives a massive boost compared to air." },
      { kind: "quiz", src: "4.9", prompt: "Which change makes an electromagnet WEAKER?",
        options: ["Removing the iron core", "Adding more wire loops", "Increasing the electric current", "Replacing an air core with an iron core"], answer: 0,
        explain: "From 4.9 (p. 4) and 08b (slides 17–18): an iron core becomes an induced magnet that strongly boosts the field. Removing it weakens the electromagnet." },

      { kind: "learn", title: "Electromagnet vs. Permanent Magnet", src: "4.9 Electromagnetism.pdf & 08b PowerPoint",
        body: "Unlike permanent magnets, an electromagnet's field can be <strong>turned on and off</strong> by controlling the current, its strength can be adjusted, and its poles can be <strong>reversed</strong> simply by flipping the direction of the electric current. <strong>08b</strong> (slide 16) also notes that parallel coils will attract or repel each other just like bar magnets!",
        tip: "That instant on/off and reversible control is why electromagnets power scrapyard cranes, relays, and electric bells (next lesson!)." },
      { kind: "quiz", src: "4.9", prompt: "What happens if you reverse the direction of current through a solenoid?",
        options: ["Its North and South poles swap", "It stops being magnetic", "It gets twice as strong", "Nothing changes"], answer: 0,
        explain: "Reversing current reverses the curl of your right-hand fingers (RHR #2), so your thumb (N pole) points to the opposite end." }
    ]
  },

  // ---- CHECKPOINT 2 ----
  {
    id: "cp2", unit: 2, type: "checkpoint", icon: "⭐", title: "Checkpoint Test 2", ref: "Lessons 3–4",
    pool: ["l3", "l4"], count: 6
  },

  // ---- LESSON 5 ----
  {
    id: "l5", unit: 3, type: "lesson", icon: "🔔", title: "Real-World Electromagnets", ref: "09 Worksheet",
    steps: [
      { kind: "learn", title: "1. Lifting Electromagnet", src: "09 - Applications Worksheet (SW-41)",
        body: "Worksheet <strong>SW-41</strong> (Problem 1) asks about scrapyard <strong>lifting electromagnets</strong>. The coils on the two legs are wound in opposite senses so one leg becomes a <strong>North pole</strong> and the other a <strong>South pole</strong>, creating a strong concentrated horseshoe-style field that holds heavy steel scrap. Turn the current off and the scrap drops immediately!",
        tip: "SW-41(a) asks how to increase its strength—same 3 factors from 4.9/08b: increase the <strong>current</strong>, add more <strong>coils/turns</strong>, or use a better <strong>soft iron core</strong>." },
      { kind: "quiz", src: "09", prompt: "How does a lifting electromagnet drop heavy scrap metal on command?",
        options: ["Turn off the electric current", "Hammer the coil repeatedly", "Reverse the battery polarity", "Heat the crane cable"], answer: 0,
        explain: "Electromagnets only stay magnetic while current flows—cutting the current releases the scrap metal." },

      { kind: "learn", title: "2. Electromagnetic Relay (2 Circuits)", src: "09 - Applications Worksheet (SW-42)", diagram: SVG.relayDiagram(),
        body: "Worksheet <strong>SW-42</strong> (Problem 2) covers the <strong>electromagnetic relay</strong>, which uses <strong>two separate circuits</strong>. Turning on a small, safe low-current control circuit (Circuit 1) energizes an electromagnet, pulling a pivoted soft-iron armature across a gap to close the contact point of a second, often high-current circuit (Circuit 2).",
        tip: "SW-42(c) asks the purpose of the <strong>spring and contact point</strong>: the contact point completes Circuit 2 when pulled shut, and the spring pulls the armature back open as soon as Circuit 1 turns off." },
      { kind: "quiz", src: "09", prompt: "Why does an electromagnetic relay use TWO separate circuits?",
        diagram: SVG.relayDiagram(),
        options: ["So a safe small current can switch a larger circuit on/off", "To double the battery voltage", "To make it buzz continuously", "Because one circuit cannot power a coil"], answer: 0,
        explain: "Circuit 1 controls the electromagnet safely; Circuit 2 carries the load switched open/closed by the armature." },

      { kind: "learn", title: "Soft Iron vs. Hard Iron", src: "09 - Applications Worksheet (SW-42)",
        body: "SW-42(a) and (b) highlight a classic test distinction: a relay's core and armature MUST be made of <strong>soft iron</strong> because it magnetizes easily when current turns on and <strong>loses its magnetism immediately</strong> when current turns off. If they were made of <strong>hard iron</strong>, they would remain permanently magnetized—so the armature would stay stuck shut and fail to reopen the switch!",
        tip: "Memory hook: <strong>soft</strong> iron lets go easily; <strong>hard</strong> iron holds on stubbornly." },
      { kind: "quiz", src: "09", prompt: "What would happen if a relay's core were made of HARD iron instead of soft iron?",
        options: ["It would stay magnetized and fail to release the switch", "It would never become magnetic", "It would melt immediately", "It would reverse the current"], answer: 0,
        explain: "SW-42(b): hard iron retains magnetism after current stops, keeping the contact stuck closed." },

      { kind: "learn", title: "3. The Electric Bell (1 Circuit)", src: "09 - Applications Worksheet (SW-43)",
        body: "Unlike a relay, Worksheet <strong>SW-43</strong> (Problem 3) notes that an <strong>electric bell</strong> uses just <strong>one circuit</strong>. Current flows through the contact screw and electromagnet, pulling the soft-iron striker to hit the gong. That motion pulls the striker away from the contact screw, <strong>breaking its own circuit</strong>! The magnet turns off, the spring snaps the striker back, the circuit reconnects, and the cycle repeats rapidly.",
        tip: "SW-43(b) & (c): make the bell <strong>louder</strong> with a stronger current/magnet (more force on the striker). Increase the <strong>frequency</strong> (rings per second) with a lighter striker, stiffer spring, or shorter gap." },
      { kind: "quiz", src: "09", prompt: "Why does an electric bell only need ONE circuit (unlike a relay)?",
        options: ["The striker's motion automatically breaks and remakes its own circuit", "It uses a permanent magnet instead of a coil", "The gong supplies a second source of current", "It uses AC instead of a contact screw"], answer: 0,
        explain: "SW-43(a): as the striker moves to hit the gong, it breaks its own contact screw, resetting the electromagnet automatically." }
    ]
  },

  // ---- LESSON 6 ----
  {
    id: "l6", unit: 3, type: "lesson", icon: "✋", title: "Motor Principle & RHR #3", ref: "4.10, Extra RHR",
    steps: [
      { kind: "learn", title: "The Motor Principle", src: "4.10 The Motor Principle.pdf & Review Extra RHR.pdf",
        body: "<strong>4.10 The Motor Principle.pdf</strong> (p. 1) states the rule word-for-word:<br>\"When a current-carrying conductor runs at <strong>90°</strong> through a magnetic field, a <strong>force</strong> acts on the conductor <strong>90° to the current AND 90° to the magnetic field</strong>.\"<br>If the current and B-field are <strong>parallel</strong> (0° or 180°), NO force is produced.",
        tip: "Direct quote from <strong>Review Extra RHR.pdf</strong> answers #4 & #7: <em>\"Impossible — When the b-field and anything else are parallel, nothing happens.\"</em>" },
      { kind: "quiz", src: "Extra RHR #4", prompt: "Current travels left → right. The B-field travels right → left. What is the force on the wire?",
        diagram: SVG.rhrProblem("← Left", "→ Right", "?"),
        options: ["Zero / Nothing happens (parallel!)", "Up toward the ceiling", "Into the page", "Out of the page"], answer: 0,
        explain: "Review Extra RHR.pdf #4: when B-field and current are parallel (opposite or same line), no force happens—impossible!" },

      { kind: "learn", title: "Your Class's RHR #3 (Middle Finger!)", src: "Review Extra RHR.pdf", diagram: SVG.rhrBadge(),
        body: "Different textbooks use different hand rules, so stick strictly to your class's version verified in <strong>Review Extra RHR.pdf</strong>! Hold your <strong>RIGHT hand</strong> with three fingers mutually perpendicular (90° apart):<br>• <strong>Thumb</strong> → Magnetic field <strong>B</strong> (points N → S)<br>• <strong>Index finger</strong> → Conventional current <strong>I</strong> (+ → −)<br>• <strong>Middle finger</strong> → <strong>Force F</strong>",
        tip: "Tap the <strong>✋</strong> button in the top bar anytime during a checkpoint or boss test to open this cheat card." },
      { kind: "quiz", src: "Extra RHR #1", cols: 3,
        prompt: "Current (I): right → left. B-field (B): front → behind (into page). Which way is Force (F)?",
        diagram: SVG.rhrProblem("⊗ In", "← Left", "?"),
        options: ["↑ Ceiling (Up)", "↓ Floor (Down)", "← Left", "→ Right", "⊙ Out", "⊗ In"], answer: 0,
        explain: "Review Extra RHR.pdf #1 — Right hand: Thumb (B) into page, Index (I) left → Middle finger (F) points to the ceiling (Up)." },

      { kind: "learn", title: "The Electron Trap! (Use Left Hand!)", src: "Review Extra RHR.pdf",
        body: "Read every word of a test question! At the bottom of <strong>Review Extra RHR.pdf</strong>, there is a big bold warning: <strong>\"For electrons (or negative charge) use your left hand!!\"</strong> Keep the exact same three finger meanings (Thumb = B, Index = charge flow, Middle = F), just swap to your <strong>LEFT hand</strong>.",
        tip: "Positive ions / conventional current (+ → −) = <strong>RIGHT hand</strong>. Electrons / negative charge (−) = <strong>LEFT hand</strong>." },
      { kind: "quiz", src: "Extra RHR #10", cols: 3,
        prompt: "⚠️ ELECTRONS flow front → behind (into page). B-field points floor → ceiling (up). Which way is Force?",
        diagram: SVG.rhrProblem("↑ Up", "⊗ e⁻ In", "?"),
        options: ["→ Right", "← Left", "↑ Up", "↓ Down", "⊙ Out", "⊗ In"], answer: 0,
        explain: "Review Extra RHR.pdf #10 — LEFT hand for electrons: Thumb (B) up, Index (e⁻) into page → Middle finger points RIGHT." },

      { kind: "learn", title: "Solving Backwards for B-Field & Poles", src: "Review Extra RHR.pdf",
        body: "In <strong>Review Extra RHR.pdf</strong> (#2, #6, #9, #11, #12), you are sometimes given <strong>I</strong> and <strong>F</strong> and asked for the magnetic field or a pole! Point your <strong>index finger</strong> along I (remember: conventional current runs from the battery's <strong>+ terminal to − terminal</strong>) and your <strong>middle finger</strong> along F. Your <strong>thumb</strong> points in the direction of <strong>B (N → S)</strong>—so the tail of your thumb is the <strong>N pole</strong> and the tip is the <strong>S pole</strong>.",
        tip: "Try Extra RHR #6 right now: positive charge goes front → behind, force is up. Right index in, middle up → thumb points left (so the N pole is on your right!)." },
      { kind: "quiz", src: "Extra RHR #5", cols: 3,
        prompt: "Positive ions travel left → right. N pole is above you, S pole is below you. Which way is Force?",
        diagram: SVG.rhrProblem("↓ (N→S)", "→ + Right", "?"),
        options: ["⊙ Behind→Front (Out)", "⊗ Front→Behind (In)", "↑ Up", "↓ Down", "← Left", "→ Right"], answer: 0,
        explain: "Review Extra RHR.pdf #5 — Right hand (positive ions): Thumb (B) down (N→S), Index (I) right → Middle finger points from behind to in front (⊙ Out)." }
    ]
  },

  // ---- CHECKPOINT 3 ----
  {
    id: "cp3", unit: 3, type: "checkpoint", icon: "⭐", title: "Checkpoint Test 3", ref: "Lessons 5–6",
    pool: ["l5", "l6"], count: 6
  },

  // ---- LESSON 7 ----
  {
    id: "l7", unit: 4, type: "lesson", icon: "🔁", title: "Loops & The 90° Problem", ref: "4.10, 4.11",
    steps: [
      { kind: "learn", title: "Bending a Wire Into a Loop", src: "4.10 The Motor Principle.pdf",
        body: "<strong>4.10 The Motor Principle.pdf</strong> (p. 2) takes a straight wire and bends it into a <strong>loop</strong> inside a magnetic field. Current flows into one side of the loop and back out the other—so current travels in <strong>opposite directions on opposite sides</strong>. Using RHR #3 on each side gives <strong>opposite forces</strong> (one side pushed up, the other down), which creates a turning force!",
        tip: "As 4.10 puts it: \"Understanding how a loop experiences a turning force is the first step to creating an electric motor.\"" },
      { kind: "quiz", src: "4.10", prompt: "Why does a wire loop experience a twisting/turning force in a magnetic field?",
        options: ["Opposite sides carry current in opposite directions → opposite forces", "Both sides are pushed straight up together", "Only the North pole pushes the wire", "The loop has zero current"], answer: 0,
        explain: "4.10 (p. 2): opposite currents on opposite sides of the loop experience opposite forces in the same B-field, causing rotation." },

      { kind: "learn", title: "The 90° Rotation Limit", src: "4.10 & 4.11_DC Motor.pdf",
        body: "Both <strong>4.10</strong> (p. 2) and <strong>4.11</strong> (p. 1) highlight the same problem: if a single loop is wired directly to a battery, it can only turn up to <strong>90°</strong> (vertical)! Once it passes vertical, the same side is still carrying current the same way—so the magnetic forces pull it <strong>back</strong> the opposite way instead of letting it finish a full circle.",
        tip: "Without reversing the current, the loop just rocks back and forth and stalls upright at 90°." },
      { kind: "quiz", src: "4.10, 4.11", prompt: "Without a commutator, how far can a single loop turn before it stops/reverses?",
        options: ["Up to 90°", "180°", "360° continuously", "It can't turn at all"], answer: 0,
        explain: "4.10 (p. 2) and 4.11 (p. 1): a single loop without a commutator is limited to turning up to 90°." },

      { kind: "learn", title: "Ammeters & Voltmeters", src: "4.10 The Motor Principle.pdf",
        body: "One of the explicit learning goals of <strong>4.10 The Motor Principle.pdf</strong> (p. 1) is describing how the motor principle operates <strong>ammeters and voltmeters</strong>. Even though it's called the motor principle, analog meters simply attach a pointer needle to a current-carrying coil inside a magnetic field—more current produces a stronger force, rotating the needle farther against a spring!",
        tip: "Notice how this connects directly to why a partial (≤ 90°) turn is actually useful for a meter needle, even though it's a problem for a motor!" },
      { kind: "quiz", src: "4.10", prompt: "What law explains how analog ammeters and voltmeters move their needle?",
        options: ["The Motor Principle", "Ohm's Law only", "Magnetic saturation", "Hard iron retention"], answer: 0,
        explain: "4.10 (p. 1) highlights that the motor principle describes the operation of ammeters and voltmeters too." },

      { kind: "learn", title: "How to Keep It Spinning", src: "4.11_DC Motor.pdf",
        body: "<strong>4.11_DC Motor.pdf</strong> (p. 1) explains the exact fix for the 90° limit: \"If the <strong>current can be reversed at the right time</strong>, the poles of the loop will also reverse causing the loop to rotate another <strong>180°</strong>. Another reversal at this point will keep it rotating.\" Flipping current every half turn keeps the torque pushing the loop in the same rotational direction!",
        tip: "Up next in Lesson 8: the clever rotating ring split in half that flips current automatically without tangling wires." },
      { kind: "quiz", src: "4.11", prompt: "To make a motor loop keep rotating continuously, what must happen every half turn (180°)?",
        options: ["The current direction must reverse", "The battery must be unplugged", "The field magnets must disappear", "The magnetic field must drop to zero"], answer: 0,
        explain: "4.11 (p. 1): reversing the current every 180° flips the loop's poles so it keeps rotating in the same direction." }
    ]
  },

  // ---- LESSON 8 ----
  {
    id: "l8", unit: 4, type: "lesson", icon: "⚙️", title: "DC Motors & Commutators", ref: "4.11",
    steps: [
      { kind: "learn", title: "The Split-Ring Commutator", src: "4.11_DC Motor.pdf", diagram: SVG.commutator("split"),
        body: "In <strong>4.11_DC Motor.pdf</strong> (p. 1), the current is reversed automatically by attaching a <strong>moving ring split in half</strong> to the spinning loop—called a <strong>split-ring commutator</strong>. It makes electrical contact with the power supply through two stationary <strong>brushes</strong> (one positive, one negative) that rub against it. Each half turn, the split gap passes the brushes, swapping which half connects to `+` and `−`, reversing the current!",
        tip: "Energy transformation in a DC motor: <strong>electrical energy IN → kinetic (motion) energy OUT</strong> (also contrasted in 4.13 p. 1)." },
      { kind: "quiz", src: "4.11", prompt: "What is the job of the split-ring commutator in a DC motor?",
        diagram: SVG.commutator("split"),
        options: ["Reverse the current every half turn so it keeps spinning", "Stop the motor after 90°", "Hold the magnets still", "Turn DC into high voltage"], answer: 0,
        explain: "4.11 (p. 1): the split-ring commutator switches contacts with the brushes every 180°, reversing current so the motor spins continuously." },

      { kind: "learn", title: "Armature vs. Stationary Parts", src: "4.11_DC Motor.pdf",
        body: "<strong>4.11_DC Motor.pdf</strong> (p. 1) carefully distinguishes the moving and fixed parts of a DC motor:<br>• <strong>Armature</strong> = the loop (or coil) + the split-ring commutator → <strong>TURNS (rotates)</strong>.<br>• <strong>Brushes & field magnets</strong> → <strong>DO NOT move</strong> (the brushes stay fixed and rub against the spinning ring, which is why they are called brushes!).",
        tip: "Easy test check: if it spins on the axle, it's part of the armature." },
      { kind: "quiz", src: "4.11", prompt: "Which parts of a DC motor make up the spinning ARMATURE?",
        options: ["The coil/loop and split-ring commutator", "The brushes and field magnets", "Only the battery", "The brushes and axle bearings"], answer: 0,
        explain: "4.11 (p. 1): 'The loop and commutator turn – they make up the armature. The brushes and field magnets do not move.'" },

      { kind: "learn", title: "Analyzing a Coiled Armature (4 Steps)", src: "4.11_DC Motor.pdf", diagram: SVG.solenoid("N", "S"),
        body: "<strong>4.11_DC Motor.pdf</strong> (p. 3) shows it's often easier to analyze a wound coil using <strong>RHR #2 (coils)</strong> in 4 steps:<br>1. Trace conventional current out of the <strong>+ terminal</strong>.<br>2. Follow it into the commutator half and around the coil.<br>3. Use <strong>RHR #2</strong> to label which end of the coil is <strong>N</strong> and which is <strong>S</strong>.<br>4. Apply the Law of Poles: <strong>N repels N and S repels S</strong> to find which way the coil rotates!",
        tip: "In the PDF's worked example (p. 3 a), the left end of the coil is induced N beside the fixed N magnet—so N repels N and it rotates clockwise!" },
      { kind: "quiz", src: "4.11", prompt: "If the left end of a coiled armature is induced North next to a fixed North magnet, what happens?",
        options: ["N repels N, pushing the coil to rotate", "N attracts N, locking it forever", "Nothing happens", "The coil stops experiencing any force"], answer: 0,
        explain: "4.11 (p. 3 step 4): N repels N and S repels S, pushing the coil to rotate away from the matching fixed pole." },

      { kind: "learn", title: "The Electron Flow Warning in 4.11!", src: "4.11_DC Motor.pdf",
        body: "<strong>4.11_DC Motor.pdf</strong> (p. 1) includes a specific warning: <em>\"NOTE: the current is not given as conventional current – it is given as electron flow. Determine the direction of the current first.\"</em> Always check whether a motor diagram marks <strong>conventional current (+ → −)</strong> or <strong>electron flow (− → +)</strong> before using RHR #3—otherwise your force arrow will be backwards!",
        tip: "Habit for tests: circle <strong>+</strong> and <strong>e⁻</strong> on every motor diagram first. If it shows electron flow, either reverse the arrows or use your <strong>LEFT hand</strong>." },
      { kind: "quiz", src: "4.11", prompt: "A DC motor diagram labels electron flow instead of conventional current. What should you do before using RHR?",
        options: ["Find the conventional current direction (opposite) or use your left hand", "Use your right hand the exact same way", "Ignore the current arrow", "Flip N and S on the commutator"], answer: 0,
        explain: "4.11 (p. 1): convert electron flow to conventional current first (or switch to your left hand per Review Extra RHR.pdf)." }
    ]
  },

  // ---- CHECKPOINT 4 ----
  {
    id: "cp4", unit: 4, type: "checkpoint", icon: "⭐", title: "Checkpoint Test 4", ref: "Lessons 7–8",
    pool: ["l7", "l8"], count: 6
  },

  // ---- LESSON 9 ----
  {
    id: "l9", unit: 5, type: "lesson", icon: "⚡", title: "Faraday's Law", ref: "4.12",
    steps: [
      { kind: "learn", title: "Electromagnetic Induction & emf", src: "4.12_Faraday and Lenz.pdf", diagram: SVG.faradayCoil(true),
        body: "<strong>4.12_Faraday and Lenz.pdf</strong> (p. 1) defines producing electricity from magnetism as <strong>electromagnetic induction</strong>, discovered by <strong>Michael Faraday</strong>. Faraday's Law states: when a conductor is near a <strong>moving or changing magnetic field</strong>, an electric potential difference (voltage)—called an <strong>electromotive force (emf)</strong>—is induced across the conductor, causing an induced current to flow. A <strong>stationary magnet</strong> induces NO current!",
        tip: "Note from 4.12 (p. 1): there is a slight technical difference between potential difference (voltage) and emf, but for SPH3U you can treat them as the same idea." },
      { kind: "quiz", src: "4.12", prompt: "What happens if a strong magnet sits completely STATIONARY inside a coil of wire?",
        diagram: SVG.faradayCoil(false),
        options: ["No current is induced", "Maximum current flows forever", "A steady DC current flows", "The coil turns into a battery"], answer: 0,
        explain: "4.12 (p. 1): 'A stationary magnet will not induce current. There must be motion of the coil or magnet to induce current.'" },

      { kind: "learn", title: "Relative Motion Works Both Ways", src: "4.12_Faraday and Lenz.pdf",
        body: "Question (a) in <strong>4.12_Faraday and Lenz.pdf</strong> (p. 1) asks why you can move <strong>either</strong> the magnet OR the wire to induce current. Because all that matters is <strong>relative motion</strong>: either way, the conductor experiences a changing magnetic field passing through it! No relative motion means no changing field and zero emf.",
        tip: "Keep in mind: moving the magnet <em>toward</em> the coil induces current one way; moving it <em>away</em> reverses the direction." },
      { kind: "quiz", src: "4.12", prompt: "Does moving the wire coil near a still magnet induce current too?",
        options: ["Yes — relative motion between coil and field induces current", "No, only the magnet is allowed to move", "Only if the wire is copper", "Only on AC batteries"], answer: 0,
        explain: "4.12 (p. 1): either moving the magnet or moving the coil produces a changing magnetic field relative to the wire." },

      { kind: "learn", title: "Faraday's 3 Strength Factors", src: "4.12_Faraday and Lenz.pdf",
        body: "<strong>4.12_Faraday and Lenz.pdf</strong> (p. 1) lists the exact <strong>3 factors</strong> that increase the magnitude of induced emf and current:<br>1. <strong>Speed (velocity) of the magnet</strong> — higher velocity → greater emf and current.<br>2. <strong>Strength of the magnetic field</strong> — stronger field → greater emf and current.<br>3. <strong>Length of wire in the magnetic field</strong> — longer wire → greater emf and current.",
        tip: "Question (b) on 4.12 (p. 1): the simplest way to pack a longer wire into a small magnetic field is to <strong>coil it into many loops</strong>!" },
      { kind: "quiz", src: "4.12", prompt: "What is the simplest way to put a LONGER wire into a magnetic field without taking up lots of space?",
        options: ["Wind the wire into a coil with many loops", "Cut the wire into pieces", "Use thicker rubber insulation", "Stop moving the magnet"], answer: 0,
        explain: "4.12 (p. 1 Q b): coiling the wire into loops fits far more wire length inside the same magnetic field." },

      { kind: "learn", title: "Galvanometers & Direction", src: "4.12_Faraday and Lenz.pdf",
        body: "Because pushing a small hand magnet near a coil produces only a tiny current, <strong>4.12_Faraday and Lenz.pdf</strong> (p. 1) uses a <strong>galvanometer</strong>—a <strong>sensitive current detector</strong> whose needle deflects left or right depending on the current direction. Pushing the North pole in makes it kick one way; pulling it out (or pushing the South pole in) reverses the current and kicks the needle the opposite way!",
        tip: "Remember: the galvanometer measures both that current exists AND which direction it flows." },
      { kind: "quiz", src: "4.12", prompt: "If you pull a magnet OUT of a coil instead of pushing it IN, what happens to the induced current?",
        options: ["It reverses direction", "It stops permanently", "It becomes double the speed", "Nothing changes"], answer: 0,
        explain: "4.12 (p. 1–2): reversing the motion (or flipping the approaching pole) reverses the direction of induced current." }
    ]
  },

  // ---- LESSON 10 ----
  {
    id: "l10", unit: 5, type: "lesson", icon: "🛡️", title: "Lenz's Law", ref: "4.12",
    steps: [
      { kind: "learn", title: "Lenz's Law: Oppose the Change!", src: "4.12_Faraday and Lenz.pdf",
        body: "<strong>4.12_Faraday and Lenz.pdf</strong> (p. 2) states <strong>Lenz's Law</strong> word-for-word:<br>\"Induced current is in a direction that <strong>opposes the change or motion that produced it</strong>.\"<br>In short, the coil always fights what you're doing to it—so you can predict the exact direction of induced current.",
        tip: "4.12 (p. 2–3) applies Lenz's Law in 3 situations: (I) bar magnet approaching a single loop, (II) bar magnet approaching a solenoid, and (III) a straight wire moving through a magnetic field." },
      { kind: "quiz", src: "4.12", prompt: "According to Lenz's Law, the direction of an induced current always:",
        options: ["Opposes the change or motion that produced it", "Helps the magnet move faster", "Points from negative to positive always", "Creates a permanent magnet"], answer: 0,
        explain: "4.12 (p. 2): Lenz's law states that induced current is in a direction that opposes the change or motion that produced it." },

      { kind: "learn", title: "Solenoids: Pushing In vs. Pulling Out", src: "4.12_Faraday and Lenz.pdf", diagram: SVG.faradayCoil(true),
        body: "For a bar magnet near a solenoid (<strong>4.12</strong> p. 2 & p. 4 steps):<br>1. Identify which pole (N/S) and direction the magnet moves.<br>2. Choose the induced pole that <strong>opposes</strong> that motion: push <strong>N in → induce N</strong> (to repel); pull <strong>S out → induce N</strong> (to attract it back!).<br>3. Use <strong>RHR #2</strong> (thumb on induced N) to find the induced current direction!",
        tip: "Heads-up on a small wording typo in <strong>4.12</strong> p. 2 II(a): it says a South pole moving <em>away</em> induces a pole to 'repel'—physics-wise, pulling a South pole away is opposed by an induced <strong>North pole attracting</strong> it back." },
      { kind: "quiz", src: "4.12", prompt: "A SOUTH pole of a bar magnet is pulled AWAY from the left side of a solenoid. Which pole is induced on the left side?",
        options: ["North (to attract and oppose it leaving)", "South (to repel it faster)", "No pole is induced", "Both N and S on the same end"], answer: 0,
        explain: "To oppose a South pole moving away, the coil must induce a North pole on that side to attract it back!" },

      { kind: "learn", title: "Straight Wire Moving in a B-Field", src: "4.12_Faraday and Lenz.pdf",
        body: "Case III in <strong>4.12_Faraday and Lenz.pdf</strong> (p. 3): if a segment of a closed loop moves <strong>UP</strong> through a magnetic field, the induced current must flow in a direction that creates a force (RHR #3) <strong>DOWN</strong>—opposite the motion! Just like the motor principle, if the wire moves <strong>parallel</strong> to the B-field (right through horizontal lines), no perpendicular force is possible, so <strong>induced current is zero (impossible)</strong>.",
        tip: "Check: perpendicular motion = induction; parallel motion = impossible (0 emf, 0 current)." },
      { kind: "quiz", src: "4.12", prompt: "A wire moves horizontally to the RIGHT, completely parallel to a horizontal magnetic field. How much current is induced?",
        options: ["None — parallel motion induces zero current", "Maximum current", "Half the normal current", "It creates a DC motor"], answer: 0,
        explain: "4.12 (p. 3): 'it is impossible to induce a current if the wire is moving parallel to the magnetic field.'" },

      { kind: "learn", title: "Why Lenz's Law Makes Sense", src: "4.12_Faraday and Lenz.pdf",
        body: "<strong>4.12_Faraday and Lenz.pdf</strong> (p. 3) ends with a 5-step chain tying Lenz's Law to the <strong>Law of Conservation of Energy</strong>:<br>1. Wire moves in a magnetic field<br>2. Current is induced in the wire<br>3. That induced current creates its own magnetic field<br>4. The two magnetic fields interact, creating a force<br>5. That force <strong>opposes the motion</strong>—so it takes mechanical <strong>work</strong> to generate electrical energy!",
        tip: "No free energy allowed! If the force helped your push instead of opposing it, you'd get infinite energy from nothing." },
      { kind: "quiz", src: "4.12", prompt: "Which fundamental law of physics does Lenz's Law obey?",
        options: ["Law of Conservation of Energy", "Law of Magnetic Saturation", "Law of Static Friction", "Law of Soft Iron"], answer: 0,
        explain: "4.12 (p. 3): Lenz's law obeys the law of conservation of energy—it takes work to produce energy in a different form." }
    ]
  },

  // ---- CHECKPOINT 5 ----
  {
    id: "cp5", unit: 5, type: "checkpoint", icon: "⭐", title: "Checkpoint Test 5", ref: "Lessons 9–10",
    pool: ["l9", "l10"], count: 6
  },

  // ---- LESSON 11 ----
  {
    id: "l11", unit: 6, type: "lesson", icon: "🏭", title: "AC vs DC Generators", ref: "4.13",
    steps: [
      { kind: "learn", title: "Motors vs. Generators", src: "4.13 - Generators.pdf",
        body: "<strong>4.13 - Generators.pdf</strong> (p. 1) starts with the key symmetry: <em>\"Motors and generators are essentially the same device – just opposites.\"</em><br>• <strong>Electric motor:</strong> <strong>electrical</strong> energy IN → <strong>kinetic</strong> energy OUT.<br>• <strong>Generator:</strong> <strong>kinetic</strong> energy IN → <strong>electrical</strong> energy OUT (turned by wind turbines, hydro dams, steam, etc.).",
        tip: "If you physically spin a DC motor by hand, it acts as a DC generator!" },
      { kind: "quiz", src: "4.13", prompt: "In an electrical GENERATOR, what energy transformation happens?",
        options: ["Kinetic energy → Electrical energy", "Electrical energy → Kinetic energy", "Thermal energy → Sound only", "No energy changes"], answer: 0,
        explain: "4.13 (p. 1): in a generator, kinetic energy is put in and electrical energy is produced." },

      { kind: "learn", title: "DC Generators & Split-Ring Commutators", src: "4.13 - Generators.pdf", diagram: SVG.commutator("split"),
        body: "<strong>4.13 - Generators.pdf</strong> (p. 1–2) explains how a <strong>DC generator</strong> outputs current continuously in one direction: as the coil spins, Lenz's law opposes the motion (down-moving side feels an upward force; RHR #3 gives the current). Inside the loop, the induced current naturally <strong>switches every half turn as it passes vertical</strong> (at vertical, the wire moves parallel to B so induced current is briefly zero!). The <strong>split-ring commutator</strong> swaps brushes at the exact same moment, keeping the output brush `+` on the same side!",
        tip: "Same split ring as a DC motor—just doing the opposite job ('undoing' the internal AC flip)." },
      { kind: "quiz", src: "4.13", prompt: "What part lets a DC generator output current in one direction even though current flips inside the loop?",
        diagram: SVG.commutator("split"),
        options: ["Split-ring commutator", "Slip-ring commutator", "Soft-iron nail", "Galvanometer"], answer: 0,
        explain: "4.13 (p. 1–2): the split-ring commutator swaps brushes every half turn as the coil passes vertical, keeping output DC." },

      { kind: "learn", title: "AC Generators & Slip Rings", src: "4.13 - Generators.pdf", diagram: SVG.commutator("slip"),
        body: "<strong>4.13 - Generators.pdf</strong> (p. 3) makes turning a DC generator into an <strong>AC generator</strong> simple: <em>\"The current in the armature is already AC. It is the split-ring commutator that 'undoes' the alternating.\"</em> Replace the split ring with <strong>two separate solid rings</strong> called a <strong>slip-ring commutator</strong>. Now each half of the loop always contacts the same brush, so the output alternates with the coil!",
        tip: "Memory hook: <strong>S</strong>lip rings (2 smooth solid rings) → <strong>AC</strong>. <strong>Split</strong> ring (1 ring with a gap) → <strong>DC</strong>." },
      { kind: "quiz", src: "4.13", prompt: "What modification turns a DC generator into an AC generator?",
        diagram: SVG.commutator("slip"),
        options: ["Use two solid slip rings instead of a split ring", "Remove the magnets completely", "Add a battery to the brush", "Freeze the armature"], answer: 0,
        explain: "4.13 (p. 3): replacing the split ring with two separate solid slip rings keeps each side on the same brush → AC output." },

      { kind: "learn", title: "North American AC Frequency (60 Hz)", src: "4.13 - Generators.pdf",
        body: "From <strong>4.13 - Generators.pdf</strong> (p. 1):<br>• <strong>DC (direct current):</strong> flows continuously in one direction.<br>• <strong>AC (alternating current):</strong> periodically changes direction.<br>In North America, AC is generated at a frequency of <strong>60 Hz</strong>—meaning it completes 60 full cycles per second and <strong>changes direction 120 times per second</strong> (2 reversals per cycle)!",
        tip: "Why does the grid use AC instead of DC? Because <strong>transformers</strong> (Lesson 12) only work with AC!" },
      { kind: "quiz", src: "4.13", prompt: "North American AC is 60 Hz. How many times per second does it change direction?",
        options: ["120 times per second", "60 times per second", "30 times per second", "It never changes direction"], answer: 0,
        explain: "4.13 (p. 1): 60 Hz means 60 cycles/s, changing direction 120 times per second." }
    ]
  },

  // ---- LESSON 12 ----
  {
    id: "l12", unit: 6, type: "lesson", icon: "🔌", title: "Transformers & Power Lines", ref: "4.14",
    steps: [
      { kind: "learn", title: "Why High Voltage Wins (P = I²R)", src: "4.14 - Transformers.pdf",
        body: "<strong>4.14 - Transformers.pdf</strong> (p. 1) explains why AC won over DC for power grids: power plants generate electricity at low voltage, step it UP to very high voltage (e.g., ~10,000 V) for long-distance transmission, then step it DOWN at substations to <strong>240 V or 120 V</strong> for homes. Heat loss in lines follows <strong>P = I²R</strong>!<br>Worked example in 4.14 (10 kW over 1.0 Ω wire):<br>• At <strong>200 V</strong> → I = 50 A → loses <strong>2500 W</strong>!<br>• At <strong>2000 V</strong> → I = 5 A → loses only <strong>25 W</strong>!",
        tip: "Because current is <strong>squared</strong> in P = I²R, raising voltage 10× cuts current 10× and slashes heat loss by <strong>100×</strong>!" },
      { kind: "quiz", src: "4.14", prompt: "Why do power lines transmit electricity at VERY high voltages (like 10,000 V)?",
        options: ["Lower current cuts wasted heat loss (P = I²R) dramatically", "High voltage weighs less in cables", "Low voltage cannot travel in copper", "To keep lights brighter at power plants"], answer: 0,
        explain: "4.14 (p. 1): higher voltage means lower current for the same power, slashing heat loss (P = I²R)." },

      { kind: "learn", title: "How Transformers Work (Iron Core + AC)", src: "4.14 - Transformers.pdf", diagram: SVG.transformer("up"),
        body: "<strong>4.14 - Transformers.pdf</strong> (p. 2) outlines the 3-step mechanism: the power supply sends <strong>AC</strong> into the <strong>primary coil</strong> → creating a changing magnetic field that travels through the <strong>iron core</strong> → inducing a current in the <strong>secondary coil</strong>. The core is iron to focus/strengthen the magnetic field (high permeability), and the input MUST be <strong>AC</strong> because by Faraday's law, only a changing field induces current!",
        tip: "DC in the primary coil makes a constant (unchanging) magnetic field → zero induced current in the secondary coil." },
      { kind: "quiz", src: "4.14", prompt: "Why MUST a transformer's primary coil receive AC instead of DC?",
        diagram: SVG.transformer("up"),
        options: ["A changing magnetic field is needed to induce current in the secondary coil", "DC produces a constant magnetic field that increases voltage infinitely", "DC cannot flow through copper coils", "AC has no magnetic field"], answer: 0,
        explain: "4.14 (p. 2): by Faraday's law, only a changing magnetic field (from AC) induces current in the secondary coil." },

      { kind: "learn", title: "Turns Ratio: Step-Up vs. Step-Down", src: "4.14 - Transformers.pdf", diagram: SVG.transformer("down"),
        body: "<strong>4.14 - Transformers.pdf</strong> (p. 2) gives the turns-ratio formula: <strong>Vₚ / Vₛ = Nₚ / Nₛ</strong>, where Nₚ is turns on the primary (input) coil and Nₛ is turns on the secondary (output) coil.<br>• <strong>Step-up transformer:</strong> MORE turns on secondary (Nₛ > Nₚ) → <strong>increases V, decreases I</strong>.<br>• <strong>Step-down transformer:</strong> FEWER turns on secondary (Nₛ < Nₚ) → <strong>decreases V, increases I</strong>.",
        tip: "Check your PDF answer key (p. 3 #3a): more turns on the primary than secondary = step-down (decreases voltage, increases current)." },
      { kind: "quiz", src: "4.14", prompt: "A transformer has MORE turns on the primary coil than the secondary coil. What is it?",
        diagram: SVG.transformer("down"),
        options: ["Step-down (decreases V, increases I)", "Step-up (increases V, decreases I)", "A DC generator", "A transformer with no voltage change"], answer: 0,
        explain: "4.14 (p. 3 #3a): fewer secondary turns means a step-down transformer—it decreases voltage and increases current." },

      { kind: "learn", title: "Energy Conservation (Pₚ = Pₛ)", src: "4.14 - Transformers.pdf",
        body: "Because energy cannot be created or destroyed, input power equals output power in an ideal transformer (<strong>4.14</strong> p. 2): <strong>Pₚ = Pₛ</strong>. Combining with P = IV gives <strong>Vₚ / Vₛ = Iₛ / Iₚ</strong> and <strong>Iₚ / Iₛ = Nₛ / Nₚ</strong>. So doubling voltage <strong>halves</strong> the current!",
        tip: "Worked door-chime example from 4.14 (p. 3 #4): 120 V → 12 V, 800 primary turns, 1.5 A chime:<br>• Nₛ = 800 × (12/120) = <strong>80 turns</strong><br>• Iₚ = 1.5 × (12/120) = <strong>0.15 A</strong>" },
      { kind: "quiz", src: "4.14", prompt: "If an ideal transformer DOUBLES the voltage of the primary signal, what happens to the current?",
        options: ["It is cut in half", "It doubles too", "It stays the same", "It drops to zero"], answer: 0,
        explain: "4.14 (p. 3 #3b): since Pₚ = Pₛ (and P = IV), doubling the voltage cuts the current in half." }
    ]
  },

  // ---- CHECKPOINT 6 ----
  {
    id: "cp6", unit: 6, type: "checkpoint", icon: "⭐", title: "Checkpoint Test 6", ref: "Lessons 11–12",
    pool: ["l11", "l12"], count: 6
  },

  // ---- FINAL BIG TEST ----
  {
    id: "boss", unit: 6, type: "boss", icon: "👑", title: "Final Electromagnetism Boss Test", ref: "All 12 Lessons",
    pool: ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8", "l9", "l10", "l11", "l12"],
    extra: [
      { kind: "quiz", src: "Extra RHR #2", cols: 3,
        prompt: "Current (I): front → behind (into page). Force (F): to your right. Which way is the B-field?",
        diagram: SVG.rhrProblem("?", "⊗ In", "→ Right"),
        options: ["↓ Floor (Down)", "↑ Ceiling (Up)", "← Left", "→ Right", "⊙ Out", "⊗ In"], answer: 0,
        explain: "Review Extra RHR.pdf #2 — Right hand: Index (I) into page, Middle (F) right → Thumb (B) points to the floor (Down)." },
      { kind: "quiz", src: "Extra RHR #3", cols: 3,
        prompt: "Current (I): head → feet (down). B-field (B): front → behind (into page). Which way is Force (F)?",
        diagram: SVG.rhrProblem("⊗ In", "↓ Down", "?"),
        options: ["← Left", "→ Right", "↑ Up", "↓ Down", "⊙ Out", "⊗ In"], answer: 0,
        explain: "Review Extra RHR.pdf #3 — Right hand: Thumb (B) into page, Index (I) down → Middle (F) points to the left." },
      { kind: "quiz", src: "Extra RHR #7", cols: 3,
        prompt: "Electrons flow front → behind. Force pushes the wire behind you (same axis!). Where is the S pole?",
        diagram: SVG.rhrProblem("?", "⊗ e⁻ In", "⊗ In"),
        options: ["Impossible (parallel!)", "↑ Ceiling", "↓ Floor", "← Left", "→ Right", "⊙ Out"], answer: 0,
        explain: "Review Extra RHR.pdf #7: 'Impossible - When the b-field and anything else are parallel, nothing happens.'" },
      { kind: "quiz", src: "Extra RHR #8", cols: 3,
        prompt: "Positive ions travel front → behind (into page). N pole is on your left, S pole is on your right. Which way is Force?",
        diagram: SVG.rhrProblem("→ (N→S)", "⊗ + In", "?"),
        options: ["↑ Ceiling (Up)", "↓ Floor (Down)", "← Left", "→ Right", "⊙ Out", "⊗ In"], answer: 0,
        explain: "Review Extra RHR.pdf #8 — Right hand: Thumb (B) right (N→S), Index (I) into page → Middle (F) points to the ceiling (Up)." }
    ],
    count: 15
  }
];

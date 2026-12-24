// MagLingo content — every fact drawn directly from the SPH3U Unit 4 PDFs in /electro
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
      { kind: "learn", title: "What Makes a Magnet?", src: "08, 4.8", diagram: SVG.domains(true),
        body: "Magnetism comes from the arrangement of atoms — especially spinning electrons! In magnets, tiny crystal regions called <strong>magnetic domains</strong> line up in the same direction.",
        tip: "Ancient natural magnets were found in Magnesia (Greece) and called <strong>lodestones</strong> (magnetite, Fe₃O₄)." },
      { kind: "quiz", src: "4.8, 08b", prompt: "What is a tiny region where atomic electron spins point the same way?",
        diagram: SVG.domains(true),
        options: ["Magnetic domain", "Galvanometer", "Commutator", "Solenoid"], answer: 0,
        explain: "Magnetic domains are tiny aligned regions inside ferromagnetic materials!" },

      { kind: "learn", title: "Ferromagnetic Materials", src: "4.8, 08b",
        body: "A <strong>ferromagnetic material</strong> can be magnetized and is attracted to a magnet even when it isn't magnetized yet. The big three examples in your notes are <strong>Iron, Nickel, and Cobalt</strong>.",
        tip: "Most materials aren't ferromagnetic because their moving electrons cancel each other out." },
      { kind: "quiz", src: "4.8", prompt: "Which three metals are ferromagnetic in your lesson notes?",
        options: ["Iron, Nickel, Cobalt", "Gold, Silver, Copper", "Aluminum, Lead, Zinc", "Copper, Iron, Tin"], answer: 0,
        explain: "Iron, Nickel, and Cobalt are the three ferromagnetic metals listed in 4.8 & 08b." },

      { kind: "learn", title: "Law of Magnetic Poles", src: "4.8", diagram: SVG.polesPair("N", "S"),
        body: "Just like electric charges, <strong>opposite poles attract</strong> (N pulls S) and <strong>like poles repel</strong> (N pushes N away, S pushes S away).",
        tip: "Break a magnet in half and you get two smaller magnets — each still has a N and S pole (supports domain theory!)." },
      { kind: "quiz", src: "4.8", prompt: "What happens between these two poles?",
        diagram: SVG.polesPair("N", "N", false),
        options: ["They repel each other", "They attract each other", "Nothing happens", "They cancel out"], answer: 0,
        explain: "Like poles (N and N) repel each other!" },

      { kind: "learn", title: "How to Demagnetize a Magnet", src: "4.8", diagram: SVG.domains(false),
        body: "If you <strong>hammer, drop, or heat</strong> a magnet, the energy knocks the magnetic domains out of alignment — weakening or demagnetizing it!",
        tip: "Once a magnet reaches <strong>magnetic saturation</strong>, all domains are already lined up, so it can't get any stronger." },
      { kind: "quiz", src: "4.8", prompt: "Why does dropping or heating a magnetized screwdriver weaken it?",
        options: ["It knocks the magnetic domains out of alignment", "It turns iron into copper", "It flips N and S permanently", "It creates a solenoid"], answer: 0,
        explain: "Extra heat or hammering scrambles the aligned magnetic domains." }
    ]
  },

  // ---- LESSON 2 ----
  {
    id: "l2", unit: 1, type: "lesson", icon: "🧭", title: "Magnetic Field Lines", ref: "4.8, 08b",
    steps: [
      { kind: "learn", title: "What Is a Magnetic Field (B)?", src: "4.8", diagram: SVG.barField(),
        body: "A magnetic field is a <strong>3D area of space</strong> around a magnet that applies a non-contact force on other ferrous materials. We draw invisible field lines to visualize it.",
        tip: "Outside a magnet, field lines point <strong>N → S</strong>. Inside the magnet, they loop back <strong>S → N</strong>." },
      { kind: "quiz", src: "4.8", prompt: "Which way do magnetic field lines point OUTSIDE a bar magnet?",
        diagram: SVG.barField(),
        options: ["From North to South", "From South to North", "In random zig-zags", "Straight outward forever"], answer: 0,
        explain: "Outside a magnet: N → S. Inside a magnet: S → N." },

      { kind: "learn", title: "Rules for Drawing Field Lines", src: "4.8, 08b",
        body: "Magnetic field lines <strong>never cross</strong>. Where lines are <strong>closer together (denser)</strong>, the field is stronger. Where they are farther apart, the field is weaker.",
        tip: "That's why magnets are strongest right near the <strong>two poles</strong> and weaker at the middle!" },
      { kind: "quiz", src: "4.8, 08b", prompt: "Where is a bar magnet's magnetic field the STRONGEST?",
        options: ["Near the two poles (lines closest)", "Right in the middle of the bar", "Far away from the magnet", "Everywhere equally"], answer: 0,
        explain: "Field lines are densest near the N and S poles, so the field is strongest there." },

      { kind: "learn", title: "Compasses Follow the Field", src: "4.8, 08",
        body: "A compass needle is a tiny suspended magnet. It <strong>always lines up in the direction of the magnetic field lines</strong> around a magnet (pointing toward S outside a bar magnet).",
        tip: "As early as 121 AD, Chinese navigators noticed magnetized iron rods aligned north–south." },
      { kind: "quiz", src: "4.8", prompt: "If you place a compass near the North pole of a bar magnet, which way does the needle point?",
        options: ["Away from the North pole (along the field lines)", "Straight into the North pole", "Straight up into the sky", "It spins forever"], answer: 0,
        explain: "Field lines leave North and head toward South, and compass needles align with those lines." },

      { kind: "learn", title: "Attracting vs Repelling Fields", src: "4.8", diagram: SVG.polesPair("N", "S"),
        body: "Between <strong>opposite poles (N & S)</strong>, field lines connect directly across. Between <strong>like poles (N & N)</strong>, the lines curve away and never cross — pushing them apart!",
        tip: "Remember: non-contact force means magnets don't have to touch to push or pull." },
      { kind: "quiz", src: "4.8", prompt: "Can two magnetic field lines ever cross each other?",
        options: ["No, never!", "Yes, at the poles", "Yes, inside a compass", "Only for strong magnets"], answer: 0,
        explain: "Field lines never cross — the field has only one direction at any point." }
    ]
  },

  // ---- CHECKPOINT 1 ----
  {
    id: "cp1", unit: 1, type: "checkpoint", icon: "⭐", title: "Checkpoint Test 1", ref: "Lessons 1–2",
    pool: ["l1", "l2"], count: 6
  },

  // ---- LESSON 3 ----
  {
    id: "l3", unit: 2, type: "lesson", icon: "⭕", title: "Oersted & Wire Symbols", ref: "4.9",
    steps: [
      { kind: "learn", title: "Oersted's Accidental Discovery", src: "4.9",
        body: "In <strong>1819</strong>, Danish physicist <strong>Hans Christian Oersted</strong> discovered while lecturing that electric current through a straight wire creates a <strong>circular magnetic field</strong> around the wire!",
        tip: "Reversing the current direction reverses the direction of those magnetic field circles." },
      { kind: "quiz", src: "4.9", prompt: "What shape is the magnetic field around a straight current-carrying wire?",
        options: ["Concentric circles around the wire", "Straight parallel lines beside it", "A single line pointing N", "Two separate squares"], answer: 0,
        explain: "Oersted discovered current in a straight conductor makes circular magnetic field lines around it." },

      { kind: "learn", title: "3D Direction Symbols", src: "4.9", diagram: SVG.wireSymbol("out"),
        body: "Physics pages are 2D, so we use two arrow symbols for the 3rd dimension:<br>• <strong>⊙ (dot)</strong> = out of the page (toward you, like an arrow tip)<br>• <strong>⊗ (cross)</strong> = into the page (away from you, like arrow feathers)",
        tip: "Think of shooting an arrow: coming AT you = dot ⊙, going AWAY = X feathers ⊗." },
      { kind: "quiz", src: "4.9", prompt: "What does the symbol ⊗ mean?",
        diagram: SVG.wireSymbol("in"),
        options: ["Into the page (away from you)", "Out of the page (toward you)", "Zero magnetic field", "North pole only"], answer: 0,
        explain: "⊗ looks like the back feathers of an arrow going away — into the page!" },

      { kind: "learn", title: "RHR #1 — Straight Wire", src: "4.9",
        body: "Grab the wire mentally with your <strong>right hand</strong>: point your <strong>thumb</strong> in the direction of current <strong>I</strong>. Your curled fingers show the direction of the circular <strong>B-field</strong>!",
        tip: "Current out of page (⊙) → counter-clockwise (CCW) field. Into page (⊗) → clockwise (CW) field." },
      { kind: "quiz", src: "4.9", prompt: "Current points OUT of the page (⊙). Which way do the magnetic field circles go?",
        diagram: SVG.wireSymbol("out"),
        options: ["Counter-clockwise (CCW)", "Clockwise (CW)", "Straight upward", "There is no field"], answer: 0,
        explain: "Thumb pointing out of the page (⊙) makes your right-hand fingers curl counter-clockwise!" },

      { kind: "learn", title: "Check the Flip Side", src: "4.9", diagram: SVG.wireSymbol("in"),
        body: "Now point your right thumb <strong>INTO the page (⊗)</strong>. Your curled fingers wrap around <strong>clockwise (CW)</strong>. A compass placed anywhere on that circle points tangent to it!",
        tip: "Always check whether the diagram gives ⊙ or ⊗ before choosing CW or CCW." },
      { kind: "quiz", src: "4.9", prompt: "Current points INTO the page (⊗). Which way do the magnetic field circles go?",
        diagram: SVG.wireSymbol("in"),
        options: ["Clockwise (CW)", "Counter-clockwise (CCW)", "Out of the page", "Alternating randomly"], answer: 0,
        explain: "Right thumb into the page (⊗) → fingers curl clockwise (CW)!" }
    ]
  },

  // ---- LESSON 4 ----
  {
    id: "l4", unit: 2, type: "lesson", icon: "🌀", title: "Solenoids & Electromagnets", ref: "4.9",
    steps: [
      { kind: "learn", title: "What Is a Solenoid?", src: "4.9", diagram: SVG.solenoid("N", "S"),
        body: "Bend a wire into many loops and you get a <strong>solenoid</strong>. When current flows through it, it creates a magnetic field <strong>just like a bar magnet</strong> — with a North and South pole!",
        tip: "An electromagnet is simply a solenoid that can be <strong>turned on and off</strong> with electricity." },
      { kind: "quiz", src: "4.9", prompt: "The magnetic field of a current-carrying solenoid is most similar to:",
        diagram: SVG.solenoid("N", "S"),
        options: ["A bar magnet", "A single compass needle", "Two repelling charges", "A flat sheet of paper"], answer: 0,
        explain: "A solenoid acts like an electrically controlled bar magnet with a N and S pole." },

      { kind: "learn", title: "RHR #2 — For Solenoids", src: "4.9",
        body: "Curl your <strong>right-hand fingers</strong> around the coil in the direction of the current <strong>I</strong>. Your straight <strong>thumb</strong> points straight to the <strong>North (N) pole</strong> of the solenoid!",
        tip: "Once you find N, the opposite end is S, and field lines exit N and enter S." },
      { kind: "quiz", src: "4.9", prompt: "When using RHR #2 on a solenoid, what does your THUMB point toward?",
        options: ["The North (N) pole", "The South (S) pole", "The force direction", "The battery terminal"], answer: 0,
        explain: "Fingers curl with current I around the loops; thumb points to the North pole!" },

      { kind: "learn", title: "3 Ways to Make It Stronger", src: "4.9",
        body: "Your notes list <strong>3 factors</strong> that strengthen a solenoid's magnetic field:<br>1. Higher <strong>current</strong><br>2. More <strong>loops/turns</strong><br>3. Better <strong>core material</strong> inside (like an iron core!)",
        tip: "Adding a ferromagnetic iron core dramatically boosts the magnetic field strength." },
      { kind: "quiz", src: "4.9", prompt: "Which change makes an electromagnet WEAKER?",
        options: ["Removing the iron core", "Adding more wire loops", "Increasing the electric current", "Winding the coils tighter"], answer: 0,
        explain: "Removing the iron core removes the magnetizing material that strengthens the field." },

      { kind: "learn", title: "Electromagnet vs Permanent Magnet", src: "4.9",
        body: "Permanent magnets stay magnetized all the time. An <strong>electromagnet</strong> is an electrically powered bar magnet whose field can be turned <strong>on and off</strong> (or even reversed by flipping the current!).",
        tip: "That on/off control makes relays, lifting magnets, and electric bells possible!" },
      { kind: "quiz", src: "4.9", prompt: "What happens if you reverse the direction of current through a solenoid?",
        options: ["Its North and South poles swap", "It stops being magnetic", "It gets twice as strong", "Nothing changes"], answer: 0,
        explain: "Flipping current reverses your right-hand curl, so your thumb (N pole) points the other way!" }
    ]
  },

  // ---- CHECKPOINT 2 ----
  {
    id: "cp2", unit: 2, type: "checkpoint", icon: "⭐", title: "Checkpoint Test 2", ref: "Lessons 3–4",
    pool: ["l3", "l4"], count: 6
  },

  // ---- LESSON 5 ----
  {
    id: "l5", unit: 3, type: "lesson", icon: "🔔", title: "Real-World Electromagnets", ref: "09",
    steps: [
      { kind: "learn", title: "Lifting Electromagnet", src: "09",
        body: "Scrapyard cranes use huge <strong>lifting electromagnets</strong>. Coils are wound to make opposite poles on the legs (forming a strong horseshoe-style field). Turn current off → scrap drops instantly!",
        tip: "Increase strength by boosting current, adding coils, or using a soft iron core." },
      { kind: "quiz", src: "09", prompt: "How does a lifting electromagnet drop heavy scrap metal on command?",
        options: ["Turn off the electric current", "Hammer the coil repeatedly", "Reverse the battery polarity", "Heat the crane cable"], answer: 0,
        explain: "No current → the electromagnet turns off and releases the scrap!" },

      { kind: "learn", title: "Electromagnetic Relay", src: "09", diagram: SVG.relayDiagram(),
        body: "A <strong>relay</strong> uses <strong>two separate circuits</strong>: a small low-current circuit powers an electromagnet, which pulls a soft-iron armature to snap shut a switch in a second (often high-current) circuit.",
        tip: "The spring pulls the contact open again once the electromagnet turns off." },
      { kind: "quiz", src: "09", prompt: "Why does an electromagnetic relay use TWO separate circuits?",
        diagram: SVG.relayDiagram(),
        options: ["So a safe small current can switch a larger circuit on/off", "To double the battery voltage", "To make it buzz continuously", "Because one circuit cannot power a coil"], answer: 0,
        explain: "Circuit 1 controls the electromagnet; Circuit 2 is switched open/closed by the armature." },

      { kind: "learn", title: "Soft Iron vs Hard Iron", src: "09",
        body: "Relay cores and armatures are made of <strong>soft iron</strong> because it magnetizes easily and <strong>loses its magnetism immediately</strong> when current stops. <strong>Hard iron</strong> stays magnetized, so the relay would get stuck!",
        tip: "Classic test question: 'Why soft iron and NOT hard iron?'" },
      { kind: "quiz", src: "09", prompt: "What would happen if a relay's core were made of HARD iron instead of soft iron?",
        options: ["It would stay magnetized and fail to release the switch", "It would never become magnetic", "It would melt immediately", "It would reverse the current"], answer: 0,
        explain: "Hard iron retains magnetism, so the contact wouldn't spring back open." },

      { kind: "learn", title: "The Electric Bell", src: "09",
        body: "An electric bell uses just <strong>one circuit</strong>! Current pulls the striker to hit the gong — which <strong>breaks the contact</strong>, turning the magnet off. The spring snaps it back, reconnecting the circuit, repeating rapidly!",
        tip: "Louder bell = stronger current/magnet. Higher frequency = lighter striker / stiffer spring / shorter gap." },
      { kind: "quiz", src: "09", prompt: "Why does an electric bell only need ONE circuit (unlike a relay)?",
        options: ["The striker's motion automatically breaks and remakes its own circuit", "It uses a permanent magnet instead of a coil", "Sound waves supply the second current", "It only rings once per day"], answer: 0,
        explain: "Breaking the contact shuts off the electromagnet so the spring resets it over and over!" }
    ]
  },

  // ---- LESSON 6 ----
  {
    id: "l6", unit: 3, type: "lesson", icon: "✋", title: "Motor Principle & RHR #3", ref: "4.10, Extra RHR",
    steps: [
      { kind: "learn", title: "The Motor Principle", src: "4.10",
        body: "When a current-carrying wire runs at <strong>90° through an external magnetic field</strong>, a <strong>force</strong> pushes the wire at 90° to BOTH the current and the magnetic field!",
        tip: "If the current and B-field are <strong>parallel</strong> (0° or 180°), the force is <strong>ZERO (impossible!)</strong>." },
      { kind: "quiz", src: "4.10, Extra RHR", prompt: "Current travels left → right. The B-field travels right → left. What is the force on the wire?",
        diagram: SVG.rhrProblem("← Left", "→ Right", "?"),
        options: ["Zero / Nothing happens (parallel!)", "Up toward the ceiling", "Into the page", "Out of the page"], answer: 0,
        explain: "Straight from Review Extra RHR #4: when B-field and current are parallel, no force happens!" },

      { kind: "learn", title: "Your Class's RHR #3 (Middle Finger!)", src: "Extra RHR", diagram: SVG.rhrBadge(),
        body: "Hold your <strong>RIGHT hand</strong> so your thumb, index, and middle finger are all 90° to each other:<br>• <strong>Thumb</strong> = B-field (N → S)<br>• <strong>Index</strong> = Current I (+ → −)<br>• <strong>Middle finger</strong> = Force F",
        tip: "Hit the ✋ button in the top bar anytime during a test to check this mapping!" },
      { kind: "quiz", src: "Extra RHR #1", cols: 3,
        prompt: "Current (I): right → left. B-field (B): front → behind (into page). Which way is Force (F)?",
        diagram: SVG.rhrProblem("⊗ In", "← Left", "?"),
        options: ["↑ Ceiling (Up)", "↓ Floor (Down)", "← Left", "→ Right", "⊙ Out", "⊗ In"], answer: 0,
        explain: "Right hand: Thumb (B) into page, Index (I) left → Middle finger (F) points UP to the ceiling!" },

      { kind: "learn", title: "The Electron Trap! (Left Hand!)", src: "Extra RHR",
        body: "Read carefully on the test! If a question says <strong>electrons</strong> or <strong>negative charges</strong>, switch to your <strong>LEFT hand</strong> (using the exact same fingers: Thumb = B, Index = I, Middle = F).",
        tip: "Positive ions / conventional current (+ → −) = <strong>RIGHT hand</strong>. Electrons (−) = <strong>LEFT hand</strong>." },
      { kind: "quiz", src: "Extra RHR #10", cols: 3,
        prompt: "⚠️ ELECTRONS flow front → behind (into page). B-field points floor → ceiling (up). Which way is Force?",
        diagram: SVG.rhrProblem("↑ Up", "⊗ e⁻ In", "?"),
        options: ["→ Right", "← Left", "↑ Up", "↓ Down", "⊙ Out", "⊗ In"], answer: 0,
        explain: "LEFT hand for electrons! Thumb (B) up, Index (e⁻) into page → Middle finger points RIGHT!" },

      { kind: "learn", title: "Finding a Missing B-Field Pole", src: "Extra RHR",
        body: "RHR #3 works backwards too! Point your <strong>index finger</strong> along I and your <strong>middle finger</strong> along F. Your <strong>thumb</strong> points along B — remember, B always goes from <strong>North → South</strong>!",
        tip: "Example: battery + terminal on right, − on left → conventional current flows right → left." },
      { kind: "quiz", src: "Extra RHR #5", cols: 3,
        prompt: "Positive ions travel left → right. N pole is above you, S pole is below you. Which way is Force?",
        diagram: SVG.rhrProblem("↓ (N→S)", "→ + Right", "?"),
        options: ["⊙ Behind→Front (Out)", "⊗ Front→Behind (In)", "↑ Up", "↓ Down", "← Left", "→ Right"], answer: 0,
        explain: "Right hand (positive ions): Thumb (B) down, Index (I) right → Middle finger points OUT toward you!" }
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
      { kind: "learn", title: "Bending a Wire Into a Loop", src: "4.10",
        body: "If you bend a current-carrying wire into a <strong>loop</strong> inside a magnetic field, current travels in <strong>opposite directions</strong> on opposite sides of the loop!",
        tip: "Use RHR #3 on each side: one side gets pushed UP, the other side gets pushed DOWN." },
      { kind: "quiz", src: "4.10", prompt: "Why does a wire loop experience a twisting/turning force in a magnetic field?",
        options: ["Opposite sides carry current in opposite directions → opposite forces", "Both sides are pushed straight up together", "Only the North pole pushes the wire", "The loop has zero current"], answer: 0,
        explain: "Opposite currents in the same B-field produce opposite forces — creating rotation!" },

      { kind: "learn", title: "The 90° Limit", src: "4.10, 4.11",
        body: "A single loop connected directly to a battery can only turn up to <strong>90°</strong> before stalling vertically — because once it flips past vertical, the forces pull it back the other way!",
        tip: "That's the exact problem a DC motor has to solve to keep spinning forever." },
      { kind: "quiz", src: "4.10, 4.11", prompt: "Without a commutator, how far can a single loop turn before it stops/reverses?",
        options: ["Up to 90°", "180°", "360° continuously", "It can't turn at all"], answer: 0,
        explain: "Without reversing current, a single loop only turns up to 90°!" },

      { kind: "learn", title: "Ammeters & Voltmeters", src: "4.10",
        body: "The motor principle doesn't just spin motors — analog <strong>ammeters and voltmeters</strong> use a current-carrying coil in a magnetic field so the needle rotates proportionally to the current!",
        tip: "More current → stronger force → needle deflects further." },
      { kind: "quiz", src: "4.10", prompt: "What law explains how analog ammeters and voltmeters move their needle?",
        options: ["The Motor Principle", "Ohm's Law only", "Magnetic saturation", "Hard iron retention"], answer: 0,
        explain: "Lesson 4.10 highlights that the motor principle powers ammeters and voltmeters!" },

      { kind: "learn", title: "Keeping It Spinning", src: "4.11",
        body: "To keep turning past 90° into a full circle, the <strong>current must reverse</strong> at the right moment every <strong>half turn (180°)</strong>. That flips the coil's poles so it keeps being pushed the same way!",
        tip: "Next lesson: meet the clever split-ring gadget that does this automatically!" },
      { kind: "quiz", src: "4.11", prompt: "To make a motor loop keep rotating continuously, what must happen every half turn (180°)?",
        options: ["The current direction must reverse", "The battery must be unplugged", "The field magnets must disappear", "The loop must melt"], answer: 0,
        explain: "Reversing current every half turn flips the poles of the loop so it keeps spinning!" }
    ]
  },

  // ---- LESSON 8 ----
  {
    id: "l8", unit: 4, type: "lesson", icon: "⚙️", title: "DC Motors & Commutators", ref: "4.11",
    steps: [
      { kind: "learn", title: "The Split-Ring Commutator", src: "4.11", diagram: SVG.commutator("split"),
        body: "A DC motor attaches a moving ring split in two halves — a <strong>split-ring commutator</strong> — to the spinning loop. As it rotates past the gap, each half switches brushes, <strong>reversing the current</strong> every half turn!",
        tip: "In a DC motor, electrical energy → kinetic (motion) energy." },
      { kind: "quiz", src: "4.11", prompt: "What is the job of the split-ring commutator in a DC motor?",
        diagram: SVG.commutator("split"),
        options: ["Reverse the current every half turn so it keeps spinning", "Stop the motor after 90°", "Hold the magnets still", "Turn DC into high voltage"], answer: 0,
        explain: "The split-ring commutator flips current every 180° so the loop rotates continuously!" },

      { kind: "learn", title: "Moving vs Stationary Parts", src: "4.11",
        body: "In a DC motor:<br>• <strong>Armature</strong> (loop + split-ring commutator) → <strong>SPINS</strong><br>• <strong>Brushes & field magnets</strong> → <strong>DO NOT move</strong> (brushes rub against the spinning ring!)",
        tip: "They're called 'brushes' because they brush/rub against the rotating commutator." },
      { kind: "quiz", src: "4.11", prompt: "Which parts of a DC motor make up the spinning ARMATURE?",
        options: ["The coil/loop and split-ring commutator", "The brushes and field magnets", "Only the battery", "The wooden base and nails"], answer: 0,
        explain: "Armature = loop + commutator (moves). Brushes + field magnets stay stationary." },

      { kind: "learn", title: "Analyzing a Coiled Armature", src: "4.11", diagram: SVG.solenoid("N", "S"),
        body: "For a full wound coil between N and S magnets, use <strong>RHR #2 (coils)</strong> to find which end of the coil is North! Then <strong>N repels N and S repels S</strong> tells you which way it spins.",
        tip: "Always check the diagram first: is it showing conventional current (+ → −) or electron flow (− → +)?" },
      { kind: "quiz", src: "4.11", prompt: "If the left end of a coiled armature is induced North next to a fixed North magnet, what happens?",
        options: ["N repels N, pushing the coil to rotate", "N attracts N, locking it forever", "Nothing happens", "The fixed magnet disappears"], answer: 0,
        explain: "Like poles repel — so the coil rotates away from the matching fixed pole!" },

      { kind: "learn", title: "Watch Out for Electron Flow!", src: "4.11",
        body: "Lesson 4.11 warns specifically: some motor diagrams show <strong>electron flow</strong> instead of conventional current! Always convert to conventional current first (or use your left hand).",
        tip: "Good habit: circle '+' and 'e⁻' on your test diagram before picking a hand!" },
      { kind: "quiz", src: "4.11", prompt: "A DC motor diagram labels electron flow instead of conventional current. What should you do before using RHR?",
        options: ["Find the conventional current direction (opposite) or use your left hand", "Use your right hand the exact same way", "Ignore the current arrow", "Flip N and S on the commutator"], answer: 0,
        explain: "Conventional current runs opposite to electron flow — or just switch to your left hand!" }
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
      { kind: "learn", title: "Electromagnetic Induction", src: "4.12", diagram: SVG.faradayCoil(true),
        body: "<strong>Michael Faraday</strong> discovered the reverse of Oersted: a <strong>moving or changing magnetic field</strong> near a wire induces a voltage (<strong>emf</strong>) and electric current! A sensitive detector called a <strong>galvanometer</strong> measures it.",
        tip: "Emf stands for electromotive force (induced potential difference/voltage)." },
      { kind: "quiz", src: "4.12", prompt: "What happens if a strong magnet sits completely STATIONARY inside a coil of wire?",
        diagram: SVG.faradayCoil(false),
        options: ["No current is induced", "Maximum current flows forever", "The coil turns into a battery", "The magnet melts"], answer: 0,
        explain: "There must be relative motion or a changing field to induce current!" },

      { kind: "learn", title: "Relative Motion Works Both Ways", src: "4.12",
        body: "You can move the <strong>magnet toward the coil</strong> OR move the <strong>coil toward the magnet</strong> — either way, the wire experiences a changing magnetic field and current is induced!",
        tip: "No change = zero emf. Faster change = bigger emf." },
      { kind: "quiz", src: "4.12", prompt: "Does moving the wire coil near a still magnet induce current too?",
        options: ["Yes — relative motion between coil and field induces current", "No, only the magnet is allowed to move", "Only if the wire is copper", "Only on AC batteries"], answer: 0,
        explain: "Either moving the magnet or moving the coil changes the magnetic field at the wire!" },

      { kind: "learn", title: "Faraday's 3 Strength Factors", src: "4.12",
        body: "Three things increase the induced emf and current:<br>1. <strong>Speed (velocity)</strong> of the magnet/wire<br>2. <strong>Strength</strong> of the magnetic field<br>3. <strong>Length of wire</strong> in the field (coil it up to pack more length in!)",
        tip: "More loops = longer wire inside the field = bigger induced current." },
      { kind: "quiz", src: "4.12", prompt: "What is the simplest way to put a LONGER wire into a magnetic field without taking up lots of space?",
        options: ["Wind the wire into a coil with many loops", "Cut the wire into pieces", "Use thicker rubber insulation", "Stop moving the magnet"], answer: 0,
        explain: "Directly from 4.12: coiling the wire puts way more length into the same magnetic field!" },

      { kind: "learn", title: "What Is a Galvanometer?", src: "4.12",
        body: "Because induced currents from a small hand-moved magnet can be tiny, Faraday demos hook the coil up to a <strong>galvanometer</strong> — a sensitive current detector whose needle deflects left or right to show direction!",
        tip: "Reverse the magnet's motion or pole → the galvanometer needle flips the opposite way." },
      { kind: "quiz", src: "4.12", prompt: "If you pull a magnet OUT of a coil instead of pushing it IN, what happens to the induced current?",
        options: ["It reverses direction", "It stops permanently", "It becomes double the speed", "Nothing changes"], answer: 0,
        explain: "Reversing the motion (or the pole) reverses the direction of induced current!" }
    ]
  },

  // ---- LESSON 10 ----
  {
    id: "l10", unit: 5, type: "lesson", icon: "🛡️", title: "Lenz's Law", ref: "4.12",
    steps: [
      { kind: "learn", title: "Lenz's Law: Fight the Change!", src: "4.12",
        body: "<strong>Lenz's Law</strong> says induced current always flows in a direction that <strong>opposes the change or motion that produced it</strong>.",
        tip: "Quick slogan: the coil is stubborn — it fights whatever you try to do to it!" },
      { kind: "quiz", src: "4.12", prompt: "According to Lenz's Law, the direction of an induced current always:",
        options: ["Opposes the change or motion that produced it", "Helps the magnet move faster", "Points toward the battery", "Matches Earth's equator"], answer: 0,
        explain: "Lenz's law: induced current opposes the motion/change that created it." },

      { kind: "learn", title: "Pushing In vs Pulling Out", src: "4.12", diagram: SVG.faradayCoil(true),
        body: "• Push a <strong>N pole IN</strong> → coil makes a <strong>N pole</strong> on that end to <strong>repel</strong> it.<br>• Pull a <strong>S pole OUT</strong> → coil makes a <strong>N pole</strong> on that end to <strong>attract</strong> it back!",
        tip: "Once you know which pole the coil makes, use RHR #2 to find the induced current direction!" },
      { kind: "quiz", src: "4.12", prompt: "A SOUTH pole of a bar magnet is pulled AWAY from the left side of a solenoid. Which pole is induced on the left side?",
        options: ["North (to attract and oppose it leaving)", "South (to repel it faster)", "No pole is induced", "Both N and S on the same end"], answer: 0,
        explain: "To oppose a South pole leaving, the coil induces a North pole to pull it back!" },

      { kind: "learn", title: "Wire Moving in a Field", src: "4.12",
        body: "If a straight wire moves <strong>UP</strong> through a magnetic field, the induced force must act <strong>DOWN</strong> to oppose it. Use RHR #3 with that opposing force to find the induced current!<br>If the wire moves <strong>parallel</strong> to B, induced current is <strong>zero (impossible)</strong>.",
        tip: "Perpendicular motion = induction. Parallel motion = nothing!" },
      { kind: "quiz", src: "4.12", prompt: "A wire moves horizontally to the RIGHT, completely parallel to a horizontal magnetic field. How much current is induced?",
        options: ["None — parallel motion induces zero current", "Maximum current", "Half the normal current", "It creates a DC motor"], answer: 0,
        explain: "Directly from 4.12: it is impossible to induce a current moving parallel to the B-field." },

      { kind: "learn", title: "Why Lenz's Law Makes Sense", src: "4.12",
        body: "Lenz's law obeys the <strong>law of conservation of energy</strong>! Because the induced force opposes your push, you have to do <strong>work</strong> to generate electrical energy — no free energy allowed!",
        tip: "If it helped you instead of opposing you, a generator would accelerate forever from nothing." },
      { kind: "quiz", src: "4.12", prompt: "Which fundamental law of physics does Lenz's Law obey?",
        options: ["Law of Conservation of Energy", "Law of Magnetic Saturation", "Law of Static Friction", "Law of Soft Iron"], answer: 0,
        explain: "You have to do work against the opposing force to produce electrical energy!" }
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
      { kind: "learn", title: "Motors vs Generators", src: "4.13",
        body: "Motors and generators are basically the <strong>same device, just opposites</strong>:<br>• <strong>Motor:</strong> electrical energy IN → kinetic energy OUT<br>• <strong>Generator:</strong> kinetic energy IN → electrical energy OUT",
        tip: "Wind turbines, hydro dams, and steam turn generators to create electricity." },
      { kind: "quiz", src: "4.13", prompt: "In an electrical GENERATOR, what energy transformation happens?",
        options: ["Kinetic energy → Electrical energy", "Electrical energy → Kinetic energy", "Thermal energy → Sound only", "No energy changes"], answer: 0,
        explain: "Spin the coil (kinetic in) → induced current flows out (electrical out)!" },

      { kind: "learn", title: "DC Generators Keep One Direction", src: "4.13", diagram: SVG.commutator("split"),
        body: "Inside the spinning loop, the induced current is <strong>already AC</strong> (it reverses every half turn as it passes vertical). Adding a <strong>split-ring commutator</strong> 'undoes' the flip so output current flows in <strong>one direction (DC)</strong>!",
        tip: "Same split ring as a DC motor — just used backwards!" },
      { kind: "quiz", src: "4.13", prompt: "What part lets a DC generator output current in one direction even though current flips inside the loop?",
        diagram: SVG.commutator("split"),
        options: ["Split-ring commutator", "Slip-ring commutator", "Soft-iron nail", "Galvanometer"], answer: 0,
        explain: "The split-ring commutator switches connections every half turn to keep output DC!" },

      { kind: "learn", title: "AC Generators Use Slip Rings", src: "4.13", diagram: SVG.commutator("slip"),
        body: "To make an <strong>AC generator</strong>, replace the split ring with <strong>two separate solid rings</strong> called a <strong>slip-ring commutator</strong>. Each half of the loop stays connected to the same brush, so the output alternates!",
        tip: "Easy memory trick: <strong>S</strong>lip rings = <strong>A</strong>C (both smooth, no gap!). Split ring = DC." },
      { kind: "quiz", src: "4.13", prompt: "What modification turns a DC generator into an AC generator?",
        diagram: SVG.commutator("slip"),
        options: ["Use two solid slip rings instead of a split ring", "Remove the magnets completely", "Add a battery to the brush", "Freeze the armature"], answer: 0,
        explain: "Two solid slip rings keep each side of the loop attached to the same brush → AC output!" },

      { kind: "learn", title: "North American AC Frequency", src: "4.13",
        body: "<strong>DC</strong> flows continuously in one direction. <strong>AC</strong> periodically reverses direction. In North America, AC is generated at <strong>60 Hz</strong> — meaning it changes direction <strong>120 times per second</strong>!",
        tip: "1 full cycle = 2 direction reversals, so 60 cycles/s = 120 reversals/s." },
      { kind: "quiz", src: "4.13", prompt: "North American AC is 60 Hz. How many times per second does it change direction?",
        options: ["120 times per second", "60 times per second", "30 times per second", "It never changes direction"], answer: 0,
        explain: "Straight from 4.13: 60 Hz means 60 full cycles, changing direction 120 times per second!" }
    ]
  },

  // ---- LESSON 12 ----
  {
    id: "l12", unit: 6, type: "lesson", icon: "🔌", title: "Transformers & Power Lines", ref: "4.14",
    steps: [
      { kind: "learn", title: "Why High Voltage Wins", src: "4.14",
        body: "Power plants step voltage UP for long-distance lines because heat loss in wires is <strong>P = I²R</strong>!<br>Transmitting 10 kW over 1.0 Ω wire:<br>• At <strong>200 V</strong> → I = 50 A → loses <strong>2500 W</strong>!<br>• At <strong>2000 V</strong> → I = 5 A → loses only <strong>25 W</strong>!",
        tip: "10× higher voltage = 10× less current = <strong>100× less power wasted</strong>!" },
      { kind: "quiz", src: "4.14", prompt: "Why do power lines transmit electricity at VERY high voltages (like 10,000 V)?",
        options: ["Lower current cuts wasted heat loss (P = I²R) dramatically", "High voltage weighs less in cables", "Low voltage cannot travel in copper", "To keep lights brighter at power plants"], answer: 0,
        explain: "P = I²R: higher V means smaller I, which slashes heat loss dramatically!" },

      { kind: "learn", title: "How Transformers Work", src: "4.14", diagram: SVG.transformer("up"),
        body: "A transformer has a <strong>primary coil</strong>, a <strong>secondary coil</strong>, and an <strong>iron core</strong> (to guide the magnetic field). It ONLY works with <strong>AC</strong> — because by Faraday's law, you need a <em>changing</em> magnetic field to induce current in the secondary coil!",
        tip: "DC makes a steady field → zero induction in the secondary coil!" },
      { kind: "quiz", src: "4.14", prompt: "Why MUST a transformer's primary coil receive AC instead of DC?",
        diagram: SVG.transformer("up"),
        options: ["A changing magnetic field is needed to induce current in the secondary coil", "DC melts the iron core", "DC cannot flow through coils", "AC has no magnetic field"], answer: 0,
        explain: "By Faraday's law, only a changing (AC) magnetic field induces current in the secondary coil!" },

      { kind: "learn", title: "Step-Up vs Step-Down", src: "4.14", diagram: SVG.transformer("down"),
        body: "Turns ratio: <strong>Vₚ / Vₛ = Nₚ / Nₛ</strong><br>• <strong>Step-up:</strong> MORE turns on secondary → raises V, lowers I<br>• <strong>Step-down:</strong> FEWER turns on secondary → lowers V, raises I",
        tip: "Substations step voltage down to 240 V or 120 V for homes." },
      { kind: "quiz", src: "4.14", prompt: "A transformer has MORE turns on the primary coil than the secondary coil. What is it?",
        diagram: SVG.transformer("down"),
        options: ["Step-down (decreases V, increases I)", "Step-up (increases V, decreases I)", "A DC generator", "A broken solenoid"], answer: 0,
        explain: "Fewer secondary turns → lower voltage and higher current (step-down)!" },

      { kind: "learn", title: "Energy Is Conserved (Pₚ = Pₛ)", src: "4.14",
        body: "Because energy can't be created or destroyed, <strong>Pₚ = Pₛ</strong> (input power = output power). Since <strong>P = IV</strong>, doubling the voltage <strong>halves the current</strong> (Vₚ / Vₛ = Iₛ / Iₚ).",
        tip: "Quick math check from 4.14: 120 V → 12 V with 800 primary turns = 80 secondary turns!" },
      { kind: "quiz", src: "4.14", prompt: "If an ideal transformer DOUBLES the voltage of the primary signal, what happens to the current?",
        options: ["It is cut in half", "It doubles too", "It stays the same", "It drops to zero"], answer: 0,
        explain: "Since Pₚ = Pₛ (and P = IV), doubling voltage halves the current!" }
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
        explain: "Right hand: Index (I) into page, Middle (F) right → Thumb (B) points DOWN to the floor!" },
      { kind: "quiz", src: "Extra RHR #3", cols: 3,
        prompt: "Current (I): head → feet (down). B-field (B): front → behind (into page). Which way is Force (F)?",
        diagram: SVG.rhrProblem("⊗ In", "↓ Down", "?"),
        options: ["← Left", "→ Right", "↑ Up", "↓ Down", "⊙ Out", "⊗ In"], answer: 0,
        explain: "Right hand: Thumb (B) into page, Index (I) down → Middle (F) points LEFT!" },
      { kind: "quiz", src: "Extra RHR #7", cols: 3,
        prompt: "Electrons flow front → behind. Force pushes the wire behind you (same axis!). Where is the S pole?",
        diagram: SVG.rhrProblem("?", "⊗ e⁻ In", "⊗ In"),
        options: ["Impossible (parallel!)", "↑ Ceiling", "↓ Floor", "← Left", "→ Right", "⊙ Out"], answer: 0,
        explain: "From Extra RHR #7: when two vectors are parallel, no force can happen — impossible!" },
      { kind: "quiz", src: "Extra RHR #8", cols: 3,
        prompt: "Positive ions travel front → behind (into page). N pole is on your left, S pole is on your right. Which way is Force?",
        diagram: SVG.rhrProblem("→ (N→S)", "⊗ + In", "?"),
        options: ["↑ Ceiling (Up)", "↓ Floor (Down)", "← Left", "→ Right", "⊙ Out", "⊗ In"], answer: 0,
        explain: "Right hand: Thumb (B) right, Index (I) into page → Middle (F) points UP to the ceiling!" }
    ],
    count: 15
  }
];
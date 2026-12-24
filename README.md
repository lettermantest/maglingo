# MagLingo — The Big stuff

Bite-sized, interactive **SPH3U Electromagnetism** study quest inspired by Duolingo. Includes 12 visual learn-and-quiz lessons, 6 unit checkpoints, a 15-question Final Boss Test, and a built-in hand-rule cheat card.

**Live site:** https://lettermantest.github.io/maglingo/

## Features

- **Alternating Learn & Quiz flow:** Each regular lesson pairs short concept cards and custom inline SVG diagrams with immediate multiple-choice checks.
- **Checkpoints & Boss Test:** A 6-question checkpoint every 2 lessons, plus a 15-question Final Electromagnetism Boss Test that pulls from all 12 lessons and adds 4 extra vector-rule problems.
- **Smart retries:** Missed questions are re-queued at the end of the session so you master them before finishing.
- **Hand-Rule Cheat Card:** Click the `✋` button in the top bar anytime during a lesson or test.
- **Zero backend / 100% offline-friendly:** Progress, XP, streak, hearts, and sound preferences persist in `localStorage`. Sound effects use the Web Audio API.
- **Keyboard shortcuts:** Press `1`–`6` to select an option and `Enter` to check or continue.
- **Responsive layout:** Works on desktop and mobile screens.

## Concepts Covered

### Unit 1 · Magnets & Fields (`4.8 & 08`)

- **Lesson 1 — Magnet Basics & Domains**
  - Atomic origin of magnetism (spinning electrons) and aligned **magnetic domains**.
  - Historical context: natural **lodestones** (magnetite, Fe₃O₄).
  - **Ferromagnetic materials:** Iron, Nickel, and Cobalt.
  - **Law of magnetic poles:** Opposite poles attract (N–S), like poles repel (N–N, S–S); breaking a magnet produces two smaller magnets, supporting domain theory.
  - **Demagnetization** (heating, dropping, or hammering scrambles domains) and **magnetic saturation**.
- **Lesson 2 — Magnetic Field Lines**
  - Magnetic fields (**B**) as 3D non-contact force regions around magnets.
  - Field line direction: **N → S** outside a magnet, looping back **S → N** inside.
  - Field line rules: lines **never cross**, and closer (denser) lines mean a stronger field (strongest near the two poles).
  - How compass needles align with field lines.
  - Field patterns for attracting (connecting lines) vs. repelling (curving away) poles.
- **Checkpoint Test 1:** 6 randomized questions from Lessons 1–2.

### Unit 2 · Electricity Makes Magnetism (`4.9 & 08b`)

- **Lesson 3 — Oersted & Wire Symbols**
  - Hans Christian Oersted's 1819 discovery that electric current in a straight wire creates **concentric circular magnetic field lines**.
  - Reversing current reverses the field direction.
  - 3D page notation: `⊙` (dot) = **out of the page** toward you; `⊗` (cross) = **into the page** away from you.
  - **RHR #1 (Straight Wire):** Thumb points along current (**I**); curled fingers show the circular **B-field** (`⊙` → CCW, `⊗` → CW).
- **Lesson 4 — Solenoids & Electromagnets**
  - A coiled wire (**solenoid**) acts like a bar magnet with distinct North and South poles.
  - **RHR #2 (Solenoid):** Curled fingers follow current (**I**) around the loops; thumb points to the **North (N)** pole.
  - Three factors that strengthen a solenoid: higher current, more loops/turns, and a ferromagnetic core (e.g., iron).
  - Electromagnets vs. permanent magnets (on/off control and reversing poles by flipping current).
- **Checkpoint Test 2:** 6 randomized questions from Lessons 3–4.

### Unit 3 · Applications & Force — RHR #3 (`09, 4.10 & Extra RHR`)

- **Lesson 5 — Real-World Electromagnets**
  - **Lifting electromagnets:** Horseshoe-style pole arrangement for scrapyard cranes; cutting current drops the load.
  - **Electromagnetic relays:** Two separate circuits so a small low-current circuit can switch a separate (often high-current) circuit via a soft-iron armature and spring.
  - **Soft iron vs. hard iron:** Soft iron magnetizes easily and loses magnetism immediately when current stops; hard iron retains magnetism and would jam the switch.
  - **Electric bells:** Single self-breaking circuit where the striker's motion disconnects the contact, letting a spring reset it repeatedly. Includes loudness and frequency factors.
- **Lesson 6 — Motor Principle & RHR #3**
  - **Motor principle:** A current-carrying wire perpendicular (90°) to an external magnetic field experiences a force perpendicular to both **B** and **I**.
  - **Parallel case:** When **I** and **B** are parallel (0° or 180°), force is zero.
  - **Class RHR #3 convention:**
    - Thumb → Magnetic field **B** (N → S)
    - Index finger → Conventional current **I** (+ → −)
    - Middle finger → Force **F**
  - **Electron / negative charge rule:** Switch to the **LEFT hand** with the same finger assignments.
  - Solving backwards to determine an unknown **B-field** direction or pole location.
- **Checkpoint Test 3:** 6 randomized questions from Lessons 5–6.

### Unit 4 · Loops & DC Motors (`4.10 & 4.11`)

- **Lesson 7 — Loops & The 90° Problem**
  - Opposite sides of a current-carrying loop carry current in opposite directions, producing opposite forces and torque.
  - Why a single loop wired directly to a battery stalls at **90°** (vertical) and reverses if pushed past it.
  - Analog **ammeters and voltmeters** as applications of the motor principle.
  - Why current must reverse every **half turn (180°)** for continuous rotation.
- **Lesson 8 — DC Motors & Commutators**
  - **Split-ring commutator:** Reverses current direction every 180° so the loop rotates continuously (electrical → kinetic energy).
  - Moving vs. stationary parts: the **armature** (coil/loop + split-ring commutator) spins, while the **brushes** and **field magnets** stay fixed.
  - Analyzing wound coiled armatures using RHR #2 and like-pole repulsion.
  - Watching for **electron flow** labels vs. conventional current in motor diagrams.
- **Checkpoint Test 4:** 6 randomized questions from Lessons 7–8.

### Unit 5 · Faraday & Lenz's Law (`4.12`)

- **Lesson 9 — Faraday's Law**
  - Electromagnetic induction: a **moving or changing** magnetic field induces voltage (**emf**) and electric current; a stationary magnet induces nothing.
  - **Relative motion:** Moving either the magnet or the coil produces induction.
  - Three factors that increase induced emf/current: speed (velocity), magnetic field strength, and length of wire in the field (increased by coiling).
  - Using a **galvanometer** to detect small induced currents and direction reversals.
- **Lesson 10 — Lenz's Law**
  - Induced current always flows in a direction that **opposes the change or motion** that produced it.
  - Pushing a pole **in** induces the same pole to repel it; pulling a pole **out** induces the opposite pole to attract it back.
  - Straight wire moving perpendicular to a field vs. **parallel motion** (zero induced current).
  - Connection to the **Law of Conservation of Energy** (work must be done against the opposing force).
- **Checkpoint Test 5:** 6 randomized questions from Lessons 9–10.

### Unit 6 · Generators & Transformers (`4.13 & 4.14`)

- **Lesson 11 — AC vs. DC Generators**
  - Energy conversion contrast: **motor** (electrical → kinetic) vs. **generator** (kinetic → electrical).
  - Inside a spinning coil, induced current is naturally **AC** (reversing every half turn).
  - **DC generator:** Uses a **split-ring commutator** to rectify the output into one direction.
  - **AC generator:** Uses two solid **slip rings** so output alternates with the coil.
  - North American AC frequency: **60 Hz** = **120 direction reversals per second**.
- **Lesson 12 — Transformers & Power Lines**
  - Why long-distance transmission uses high voltage: power wasted as heat follows **P = I²R** (10× higher voltage → 10× less current → 100× less heat loss). Example from notes: 10 kW over 1.0 Ω loses 2500 W at 200 V vs. 25 W at 2000 V.
  - Transformer structure: primary coil, secondary coil, and iron core.
  - Why transformers **only work with AC** (a changing magnetic field is required by Faraday's law).
  - **Turns ratio:** `Vp / Vs = Np / Ns` — **step-up** (more secondary turns: higher V, lower I) vs. **step-down** (fewer secondary turns: lower V, higher I).
  - Ideal power conservation: `Pp = Ps`, so `Vp / Vs = Is / Ip` (e.g., 120 V → 12 V with 800 primary turns = 80 secondary turns).
- **Checkpoint Test 6:** 6 randomized questions from Lessons 11–12.

### Final Electromagnetism Boss Test

- **15 randomized questions** combining all 12 lessons plus **4 extra RHR #3 vector problems** (finding unknown **B-field** direction, perpendicular force, electron flow, and identifying impossible parallel-vector cases).

## Hand-Rule Quick Reference

| Rule | Use For | Mapping |
| --- | --- | --- |
| **RHR #1** | Straight current-carrying wire | Thumb = **I**, curled fingers = circular **B** (`⊙` → CCW, `⊗` → CW) |
| **RHR #2** | Solenoid / coil | Curled fingers = **I**, thumb = **North (N)** pole |
| **RHR #3** | Motor principle (conventional **I** / + charges) | Thumb = **B** (N → S), Index = **I** (+ → −), Middle = **F** |
| **Left-Hand Rule** | Electrons / negative charges | Same fingers as RHR #3, using the **left hand** |
| **Lenz's Law** | Direction of induced current | Opposes the change: push in → repel (same pole), pull out → attract (opposite pole) |

## Files

- `index.html` — App shell, header stats, path/quiz/result views, and cheat-card/skip modals.
- `style.css` — Layout, responsive rules, button/card styles, and animations.
- `app.js` — Quiz queue, progress persistence (`localStorage`), Web Audio SFX, and keyboard controls.
- `lessons.js` — Inline SVG illustrations, unit metadata, all 12 lessons, 6 checkpoints, and Final Boss Test.
- `favicon.svg` — Site icon matching the MagLingo header logo.

## Running Locally

No build step or dependencies required. Open `index.html` in any modern browser.

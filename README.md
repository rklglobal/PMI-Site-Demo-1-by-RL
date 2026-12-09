# PMI-Site-Demo-1-by-RL

Concept demo of a refreshed website for Palacios Marine & Industrial (PMI), by Ross Landry.
**Not the official PMI website.**

**Live:** https://rklglobal.github.io/PMI-Site-Demo-1-by-RL/

**Demo 2 (particle concept):** https://rklglobal.github.io/PMI-Site-Demo-1-by-RL/demo-2/ — refinery objects formed from drifting particles that morph between PMI's disciplines, with hotspot cards and a synthesized pulsing soundtrack. Lives in `demo-2/`.

**Facility Services (photo concept):** https://rklglobal.github.io/PMI-Site-Demo-1-by-RL/facility-services/ — a one-page site for PMI's Facility Services line, built from the facility services flyer. It opens on the plant entrance and flies into the guard house, then the four service lines (security, maintenance, grounds, janitorial) play as full-screen photography, one photo per swipe, followed by service delivery, locations and contact. Photos are AI-generated illustrations with the PMI logo applied, not real PMI job photos. Lives in `facility-services/`.

**Demo 3 (better build of the current site):** https://rklglobal.github.io/PMI-Site-Demo-1-by-RL/demo-3/ — keeps the look and structure of the new company site (white/red/black, Oswald headings, same menu and pages) and rebuilds it as one page with Demo 2's particle engine: the hero logo breaks into particles that build a refinery (no welder video), the Services section is pinned and the model changes for each of the eight service lines (including a new tank-car model for Railcar Repair), and the Locations section has the interactive particle map with pins and location windows. Mega-menu for Services, scroll-spy menu underline, full-scope side panels, animated shop and safety figures, a scroll-driven project gallery. Copy comes from the current site; photos are PMI's own project photos (no stock hard-hat images). Lives in `demo-3/`.

**Demo 5 (Quality Control page):** https://rklglobal.github.io/PMI-Site-Demo-1-by-RL/demo-5/ — a single Quality page that keeps the header, colors, fonts, section order and footer of the new company site's Quality page, rebuilt as Quality Control ("Quality Control. Our word is our bond."). Demo 2's Certifications / Welding capabilities / Quality mission cards open slide-in panels whose line diagrams draw themselves; also a scroll-filled receipt-to-turnover process line and stamp-in certification badges. Banner photo is an AI-generated (Gemini) image of two inspectors in the field, upscaled 2x (no stock hard-hat image). Lives in `demo-5/`.

**Demo 6 (full company site upgrade):** https://rklglobal.github.io/PMI-Site-Demo-1-by-RL/demo-6/ — every page of the new company site (Home, About, Safety, Quality, Services and all eight service lines, Careers, Contact) rebuilt in the Demo 5 Quality page style: sticky header that compacts on scroll, Services mega menu, full-screen phone menu, light/dark switch, Demo 2-style side rail for the sections of each page, slide-in panels with self-drawing line diagrams, animated counters, the particle office map (Demo 2/3) with a window for every office, and page-to-page transitions. Copy comes from the current site; photos are the current site's own images (the hard-hat stock photo with the brimmed helmet is left out). Lives in `demo-6/`.

## What it is (Demo 1)
- Scroll-driven 3D story (Three.js, clean white-model style): a PMI truck hauls pipe down the highway, through the gate, and a crane sets the spool on the pipe rack. Then the camera flies through the plant, one stop per self-performed discipline: Mechanical, Civil, Soft Craft, Industrial Cleaning, Pipeline, Facility Services.
- Standard sections below: capabilities, the PMI advantage, industries, about, core values, locations map, contact. All copy comes from the 2026 PMI digital brochure.
- Procedural sound design (Web Audio, no audio files): ambient score, plant hum, diesel engine tied to truck speed, air brake, crane winch, and UI hover/click sounds. Sound is opt-in on the entry screen and can be toggled bottom-left.

## Files
- `index.html`, `styles.css`, `main.js` (scene + scroll), `audio.js` (sound)
- `vendor/`: Three.js r187 (MIT), served locally
- `assets/`: brochure imagery, PMI logo, self-hosted fonts (Bebas Neue, Inter; SIL OFL)

No build step. To run locally, serve the folder (e.g. `python -m http.server`) and open `index.html`.

import { createEngine, CITIES } from './engine.js?v=1';
import { Snd } from './audio.js?v=1';

/* =========================================================
   Content: copy from PMI's current site (services pages, About, Safety, Quality) and the 2026 brochure
   ========================================================= */
const IC = {
  mech: 'M3 16h7a3 3 0 0 0 3-3V8a3 3 0 0 1 3-3h5M3 13v6M21 2v6',
  shop: 'M3 21V9l9-5 9 5v12M3 13h18M9 21v-5h6v5',
  civil: 'M3 20h18M5 20v-3h9v3M8 17v-4h4l2-6 5 3-2 3M17 13l2 4',
  soft: 'M5 3v18M19 3v18M5 8h14M5 15h14M5 15l14-7',
  clean: 'M4 21V8a8 3 0 0 1 16 0v13M4 8a8 3 0 0 0 16 0M4 14a8 3 0 0 0 16 0M9 3v2M15 3v2',
  pipe: 'M3 13v6M21 13v6M3 16h5l4-2 4 2h5M12 14V7M8 7h8',
  fac: 'M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M15 11h.01',
  rail: 'M4 15V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6zM2 15h20M7 19a1.6 1.6 0 1 0 0-.01M17 19a1.6 1.6 0 1 0 0-.01M11 6V4h2v2',
};
const svg = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const WP = 'https://palaciosmarineindustrial.com/wp-content/uploads/';
const SERVICES = [
  { key: 'mech', model: 'mech', name: 'Mechanical', kick: 'Construction · Maintenance · Turnarounds', photo: WP + '2023/09/pmi2.jpg',
    d: 'Pipe fabrication, equipment setting, code welding and turnaround execution self-performed by PMI mechanical crews.',
    short: ['Pipe fabrication, shop & field', 'Piping systems installation', 'High-alloy & specialty welding', 'Equipment setting & critical lifts', 'Structural steel erection', 'ASME U & S · NBIC R'],
    groups: [['Construction & installation', ['Pipe Fabrication (Shop & Field)', 'Piping Systems Installation', 'High-Alloy & Specialty Welding', 'Modular Assembly & Fabrication', 'Equipment Setting & Installation', 'Critical Lift Capabilities', 'Structural Steel Erection']], ['Maintenance & repair', ['Nested & Full-Service Maintenance Support', 'Equipment Assembly & Repair', 'Vessel Repair', 'Boiler & Furnace Installation & Repair', 'Boiler Tube Repair & Installation', 'Tube Bundle Removal, Repair & Installation']], ['Turnarounds & outages', ['Planning & Scheduling', 'Procurement', 'Cost Control', 'Quality Control', 'Turnaround & Shutdown Execution', 'Return to Service']], ['ASME U & S · NBIC R stamp capabilities', ['ASME U — Pressure Vessels', 'ASME S — Power Boilers', 'NBIC R — Repairs & Alterations']]] },
  { key: 'shop', model: 'shop', name: 'Shop Services', kick: 'Fabrication · Coatings · Shop support', photo: WP + 'slider2/Attachment.jpeg',
    d: 'Pipe and structural fabrication, modular assembly and shop-applied coatings across PMI’s regional facilities.',
    short: ['Pipe fabrication & modular assembly', 'Structural steel & pipe supports', 'Shop-applied industrial coatings', 'Covered abrasive blasting', 'Five regional fab shops', 'AMPP QP3 enclosed shop'],
    groups: [['Fabrication & shop support', ['Pipe Fabrication & Modular Assembly', 'Structural Steel & Pipe Supports']], ['Shop coatings', ['Shop-Applied Industrial Coatings', 'Surface Preparation & Covered Abrasive Blasting']], ['Fabrication shop locations', ['Corpus Christi, TX — 15,000 SF', 'Port Lavaca, TX — 11,200 SF', 'Houston, TX — 8,500 SF', 'Baton Rouge, LA — 6,500 SF', 'Freeport, TX — 5,800 SF']], ['Coatings facilities', ['Port Lavaca, TX — 16,000 SF covered, 200-acre site', 'Baton Rouge, LA — 26,000 SF under roof, 14,000 SF climate-controlled, 36-acre site', 'AMPP QP3 – Accredited Enclosed Shop']]] },
  { key: 'civil', model: 'civil', name: 'Heavy Civil', kick: 'Construction · Maintenance · Turnarounds', photo: null,
    d: 'Site preparation, structural concrete, deep foundations, underground piping, grouting and erosion control.',
    short: ['Site preparation & earthwork', 'Structural concrete & foundations', 'Ring walls & tank foundations', 'Deep foundations & shoring', 'Underground piping & drainage', 'Grouting · Erosion control & SWPPP'],
    groups: [['Site preparation & earthwork', ['Clearing, Grubbing & Stripping', 'Site Excavation, Backfill, Grading & Compaction', 'Subgrade Stabilization', 'Laydown Area Construction', 'Hydro-Excavation']], ['Structural concrete & foundations', ['Elevated Concrete Structures', 'Containment Structures', 'Ring Walls & Tank Foundations', 'Cast-in-Place Concrete', 'Precast Concrete Installation']], ['Concrete paving & flatwork', ['Concrete Paving', 'Concrete Curbs', 'Concrete Flatwork']], ['Deep foundations & shoring', ['Sheet Piling', 'Shoring Systems', 'Drilled Shafts', 'Concrete Piles']], ['Underground piping & drainage', ['RCP, CMP & HDPE Piping Installation', 'Site Drainage']], ['Grouting', ['Cementitious Non-Shrink Grouting', 'Epoxy Grouting']], ['Erosion control & SWPPP', ['Installation of SWPPP Controls', 'Hydro-Mulching & Seeding']]] },
  { key: 'soft', model: 'soft', name: 'Soft Craft', kick: 'Construction · Maintenance · Turnarounds', photo: WP + 'slider2/IMG_5286.jpeg',
    d: 'Scaffolding, coatings, abatement, insulation and fireproofing across shop and field.',
    short: ['Scaffolding & 3D modeling', 'Shop & field coatings', 'Wet abrasive blasting', 'Insulation & heat tracing', 'Fireproofing', 'Asbestos & lead abatement'],
    groups: [['Scaffolding', ['Erect & Dismantle', '3D Modeling', 'Site Inventory Management', 'Project Management', 'Nested Maintenance Contracts', 'Wood and Nail-Free Systems', 'Scaffolding Safety Training']], ['Coatings', ['Shop & Field Coatings', 'Exterior & Interior Tank Coatings', 'Interior Linings', 'Secondary Containment', 'Coating Systems for Corrosion Under Insulation (CUI)', 'Wet Abrasive Blasting', 'High-Pressure & Ultra-High-Pressure Water Jetting']], ['Abatement', ['Asbestos Abatement', 'Lead Abatement']], ['Insulation', ['High-Temperature Insulation', 'Cryogenic Heat & Acoustic Systems', 'Spray-Applied Insulation Coatings', 'Removable Blanket Manufacturing & Installation', 'Heat Tracing', 'Weatherproofing', 'Hot & Cold Personal Protection', 'CUI Prevention & Mitigation Programs', 'Insulation Removal & Reinstallation']], ['Fireproofing', ['Shop & Field Fireproofing', 'Epoxy & Cementitious Applications', 'New Construction Block-Outs', 'Corrosion Under Fireproofing (CUF) Programs', 'Certified Project Management Team', 'Approved Applicator for Leading Fireproofing Manufacturers']]] },
  { key: 'clean', model: 'clean', name: 'Industrial Cleaning & Tank Services', short_name: 'Cleaning & Tanks', kick: 'Construction · Maintenance · Turnarounds', photo: WP + '2023/09/fieldblastingpainting.jpg',
    d: 'Hydro-blasting, specialty cleaning, vacuum and hydro-excavation, tank maintenance and repair, and chemical decontamination.',
    short: ['Automated hydro-blasting', 'Heat exchanger cleaning', 'Vacuum & hydro-excavation', 'Tank cleaning', 'Tank maintenance & repair', 'Chemical cleaning & decon'],
    groups: [['Industrial cleaning', ['Automated Hydro-Blasting', 'Turnkey Heat Exchanger Cleaning', 'Vessel and Pipe Cleaning', 'Confined-Space Cleaning', 'Hydro-Cutting', 'Wet Abrasive Blasting', 'Specialty Cleaning & Blasting', 'Vapor Blasting', 'Dry Ice Blasting', 'Tube Brush Cleaning']], ['Vacuum, hydro-excavation & specialty', ['Dry/Wet Vacuum Services', 'Liquid Vacuum Services', 'Hydro-Excavation', 'Drain & Sewer', 'Jet Rodding', 'Sewer Inspections', 'Aboveground Storage Tank Cleaning', 'Pit & Sump Cleaning']], ['Tank maintenance & repair', ['Tank Foundations & Civil', 'Bottom Plate Replacements & Shell Weld Repairs', 'In-Service Seal Repair', 'Complete Seal Replacement', 'Internal & External Floating Roof Installation & Repair', 'Floating Roof Drain Systems', 'Roof Recovery & Appurtenances', 'Sunken or Collapsed Floating Roof Repairs', 'Stairways, Handrails & Platforms', 'Shell Nozzles, Manways & Appurtenances']], ['Chemical cleaning & decontamination', ['Pre-Commissioning & Turnaround Cleaning', 'Chemical Circulation & System Flushing', 'Hydrocarbon, Sludge & Fouling Removal', 'Scale & Deposit Removal', 'Degassing & Equipment Decontamination', 'Pickling & Passivation']]] },
  { key: 'pipe', model: 'pipe', name: 'Pipeline', kick: 'Transmission · Distribution · Gathering systems', photo: WP + '2023/09/piping.jpg',
    d: 'Integrity and specialty services, pipeline construction, repair and maintenance, and corrosion protection.',
    short: ['Pigging, anomaly digs & recoats', 'Girth welding · hot tapping', 'Gathering lines & stations', 'Launchers & receivers', 'DOT class location replacements', 'Field coatings & CUI systems'],
    groups: [['Integrity & specialty services', ['Pipeline Pigging / Cleaning', 'Anomaly Digs / Repairs / Recoats', 'Girth Welding', 'Hot Tapping / Line Stopping', 'Non-Destructive Examination (NDE)']], ['Pipeline construction', ['Gathering Line Construction', 'Compressor Stations', 'Metering Stations', 'Pumping Stations', 'Launcher & Receiver Installation']], ['Repair & maintenance', ['Steel & Plastic Pipeline Replacement & Repair', 'DOT Class Location Pipe Replacements', 'Maintenance & Restoration', 'Right-of-Way Maintenance & Reclamation']], ['Coatings & corrosion protection', ['Field-Applied Coatings', 'Recoating', 'Girth Weld Coating Systems', 'Coating Systems for Corrosion Under Insulation (CUI)', 'Coating Inspection Service']]] },
  { key: 'fac', model: 'fac', name: 'Facility Services', kick: 'Construction · Maintenance · Turnarounds', photo: null,
    d: 'Janitorial and site services, grounds maintenance, routine facility upkeep, security and on-site workforce support.',
    short: ['Janitorial & site services', 'Grounds & exterior maintenance', 'Routine facility maintenance', 'Security & access control', 'Dedicated on-site leadership', 'Backup coverage'],
    groups: [['Janitorial & site services', ['Day Porter & Recurring Janitorial Services', 'Office, In-Plant & Common Area Cleaning', 'Restroom Cleaning & Supply Replenishment', 'Carpet Extraction & Complete Floor Care', 'Floor Scrubbing, Stripping, Recoating & Waxing', 'Trash & Recycling Services', 'Facility Setups, Furniture Moves & Site Deliveries']], ['Grounds & exterior maintenance', ['Mowing, Landscaping & Groundskeeping', 'Litter, Debris & Exterior Site Cleanup', 'Sidewalk, Entryway & Common Area Maintenance', 'Exterior Pressure Washing', 'Routine Grounds Inspections & Upkeep']], ['Routine facility maintenance', ['Preventive & Routine Building Maintenance', 'Minor Repairs & General Facility Upkeep', 'Facility Walkdowns & Condition Reporting', 'Work Order & Corrective-Action Coordination', 'Daily Operations & General Site Support', 'Multi-Building Facility Support']], ['Security services', ['Gate Guard & Site Entry Services', 'Access Control, Badging & Credential Management', 'Visitor Check-In & Site Escort Services', 'Roving Patrols & Perimeter Monitoring', 'Site Access Documentation & Reporting']], ['Service delivery & workforce support', ['Dedicated On-Site Operational Leadership', 'Site-Specific Mobilization, Training & Readiness', 'Quality Inspections & Corrective-Action Tracking', 'Safety, Compliance & Performance Reporting', 'Service Continuity & Backup Coverage']]] },
  { key: 'rail', model: 'rail', name: 'Railcar Repair', kick: 'Repair · Maintenance · Testing', photo: null,
    d: 'Tank and hopper car repair, gasket replacement, safety-system maintenance, and AAR-certified qualification and testing.',
    short: ['Tank car service equipment', 'Hopper car repairs', 'Gasket replacement', 'PRD & BOV maintenance', 'Pressure & leak testing', 'AAR M-1003 certified'],
    groups: [['Tank car service equipment', ['Remove and replace valves, fittings and closures', 'Gaskets and seals', 'Pressure testing and leak testing', 'Modifications per AAR and customer specifications']], ['Hopper car repairs', ['Mechanical repairs', 'Interior lining inspection and touch-up', 'Exterior repair and painting', 'Gate, outlet and running gear support']], ['Gasket replacement', ['Manway, valve and fitting gaskets', 'Proper material selection', 'Leak testing and verification']], ['Safety system maintenance', ['Pressure relief devices (PRD)', 'Bottom outlet valves (BOV)', 'Additional safety systems', 'Qualification and recertification']], ['Qualification & testing', ['Air and nitrogen pressure testing', 'Leak testing', 'Inspection and documentation', 'Support for M1003 program requirements']], ['AAR credentials & activity codes', ['M-1003 — Quality Assurance Program Certification', 'B89 — Maintenance, Modification & Qualification of Safety Systems', 'C6r — Remove and Replace Tank Car Service Equipment, Including Gaskets, Leakage Testing & Modifications']]] },
];
const INDUSTRIES = [['petrochemical', 'Petrochemical'], ['refining', 'Refining'], ['midstream', 'Midstream'], ['food', 'Food &amp; Beverage'], ['mining', 'Mining &amp; Smelting'], ['power', 'Power Generation'], ['pulp', 'Pulp &amp; Paper'], ['datacenter', 'Mission Critical &amp; Data Centers']];
const GALLERY = [['2023/09/pmi2.jpg', 'Pipe rack installation'], ['2023/09/modularinstallproject2.jpg', 'Modular installation'], ['slider2/IMG_99212023-07-1916_21_13.jpeg', 'Column & piping'], ['slider2/Attachment.jpeg', 'Shop coatings'], ['2023/11/Modular-Installation-Projects.jpeg', 'Scaffold & insulation'], ['2023/09/boringinpipeline.jpg', 'Station piping'], ['slider2/IMG_5280.jpeg', 'Structural & access'], ['2023/09/fieldblastingpainting.jpg', 'Tank farm piping'], ['slider2/IMG20221117105958.jpeg', 'Structural steel'], ['2023/09/piping.jpg', 'Pipeline'], ['slider2/IMG_03791.jpeg', 'Fabricated steel'], ['slider2/SprayerDryer.jpeg', 'Spray dryer']];
const SHOPS = [['Corpus Christi', 'TX', 15000], ['Port Lavaca', 'TX', 11200], ['Houston', 'TX', 8500], ['Baton Rouge', 'LA', 6500], ['Freeport', 'TX', 5800]];
// what each pin's window says, from the current site (services pages list the same ten locations)
const LOCINFO = {
  'Port Lavaca': { st: 'Texas', hq: true, rows: [['Corporate office', '2392 State Hwy 35 N'], ['Fabrication shop', '11,200 SF'], ['Coatings facility', '16,000 SF covered'], ['Site footprint', '200 acres']] },
  'Corpus Christi': { st: 'Texas', rows: [['Fabrication shop', '15,000 SF']] },
  'Victoria': { st: 'Texas', rows: [] },
  'Freeport': { st: 'Texas', rows: [['Fabrication shop', '5,800 SF']] },
  'Deer Park': { st: 'Texas', rows: [] },
  'Houston': { st: 'Texas', rows: [['Fabrication shop', '8,500 SF']] },
  'Lake Charles': { st: 'Louisiana', rows: [] },
  'Baton Rouge': { st: 'Louisiana', rows: [['Fabrication shop', '6,500 SF'], ['Coatings facility', '26,000 SF under roof'], ['Climate-controlled', '14,000 SF'], ['Accreditation', 'AMPP QP3 enclosed shop']] },
  'Mobile': { st: 'Alabama', rows: [] },
  'Clarendon, Jamaica': { st: 'International', rows: [] },
};
const CITY_ST = ['TX', 'TX', 'TX', 'TX', 'TX', 'TX', 'LA', 'LA', 'AL', 'JM'];
const PL = [[13, -6], [-13, -8, 1], [-14, -30, 1], [14, -19], [14, -40], [-14, -40, 1], [-14, -44], [-8, -58], [14, -26], [14, -22]];   // label offsets so the Texas cluster stays readable

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const touch = matchMedia('(pointer:coarse)').matches;

/* =========================================================
   Sound: soft UI sounds and the Demo 2 track; starts on the first tap or click
   ========================================================= */
const snd = new Snd(); let sndStarted = false;
addEventListener('pointerdown', () => { if (!sndStarted) { sndStarted = true; snd.start(); } }, { capture: true });
document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && e.target.closest('a,button') && !e.target.closest('a,button').contains(e.relatedTarget)) snd.hover(); });
document.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) snd.click(); });
$('.snd').onclick = e => { const on = !snd.on; snd.set(on); e.currentTarget.classList.toggle('off', !on); };

/* =========================================================
   Build repeated markup
   ========================================================= */
$('.mega-grid').innerHTML = SERVICES.map((s, i) => `<button class="mtile" data-i="${i}" style="transition-delay:${0.05 + i * 0.04}s"><i>0${i + 1}</i>${svg(IC[s.key])}<b>${s.short_name || s.name}</b><em>${s.kick}</em></button>`).join('');
$('.mnav-grid').innerHTML = SERVICES.map((s, i) => `<button data-i="${i}" style="transition-delay:${0.2 + i * 0.04}s">${svg(IC[s.key])}${s.short_name || s.name}</button>`).join('');
$$('.mnav-list>a').forEach((a, i) => a.style.transitionDelay = (0.12 + i * 0.05) + 's');
$('.ind-grid').innerHTML = INDUSTRIES.map(([f, n], i) => `<figure class="ind" style="--d:${(i % 4) * 0.1 + Math.floor(i / 4) * 0.15}s"><img loading="lazy" src="../assets/ind-${f}.jpg" alt=""><figcaption>${n}<i>0${i + 1}</i></figcaption></figure>`).join('');
$('.svc-body').innerHTML = SERVICES.map((s, i) => `<div class="svc-item" data-i="${i}"><h3><em>${s.short_name || s.name}</em></h3><p class="kick">${s.kick}</p><p class="d">${s.d}</p><ul>${s.short.map((x, k) => `<li style="transition-delay:${0.28 + k * 0.05}s">${x}</li>`).join('')}</ul><button class="btn btn-line" data-open="${i}">Full scope<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>`).join('');
$('.svc-nav').innerHTML = SERVICES.map((s, i) => `<button role="tab" data-i="${i}" data-name="${s.short_name || s.name}" aria-label="${s.name}">${svg(IC[s.key])}</button>`).join('');
const maxSF = SHOPS[0][2];
$('.bars').innerHTML = SHOPS.map(([c, st, sf], i) => `<div class="bar" data-r style="--d:${i * 0.12}s"><h4>${c}<small>${st === 'TX' ? 'Texas' : 'Louisiana'}</small></h4><div class="tr"><i style="--w:${(sf / maxSF * 100).toFixed(1)}%;--d:${0.2 + i * 0.12}s"></i><b><span class="count" data-to="${sf}">${sf.toLocaleString()}</span><small>SF</small></b></div></div>`).join('');
$('.gal-track').innerHTML = GALLERY.map(([f, n]) => `<figure><img loading="lazy" src="${WP}${f}" alt="${n}" onerror="this.parentNode.remove()"><figcaption>${n}</figcaption></figure>`).join('');
$('.ftr-svc').insertAdjacentHTML('beforeend', SERVICES.map((s, i) => `<a href="#services" data-svc="${i}">${s.name}</a>`).join(''));

/* =========================================================
   Reveal on scroll: headings rise line by line, blocks fade up, counters count
   ========================================================= */
$$('.split').forEach(h => [...h.children].forEach((s, i) => { s.innerHTML = `<em style="--d:${0.08 + i * 0.12}s">${s.innerHTML}</em>`; }));
const countUp = el => { const to = +el.dataset.to, from = +(el.dataset.from || 0), t0 = performance.now(), fmt = el.dataset.from ? n => Math.round(n) : n => Math.round(n).toLocaleString('en-US'); const step = now => { const k = Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - k, 4); el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; t.classList.add('in'); t.querySelectorAll && t.querySelectorAll('.count').forEach(countUp); if (t.classList.contains('count')) countUp(t); io.unobserve(t); }), { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
$$('[data-r], .split, .q-photo').forEach(el => io.observe(el));
// clip-path hides the tiles from IntersectionObserver, so watch the grid and reveal its tiles together
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { $$('.ind').forEach(t => t.classList.add('in')); o.disconnect(); } }), { threshold: 0.15 }).observe($('.ind-grid'));
// stagger siblings that reveal together
$$('.how, .values, .zeros, .safe-grid, .practice ul, .cert-grid, .qms, .ct-list, .coat, .strip-in').forEach(g => [...g.querySelectorAll('[data-r]')].forEach((el, i) => el.style.setProperty('--d', (i * 0.08) + 's')));
$$('.count').forEach(c => { if (!c.closest('[data-r]')) io.observe(c); });

/* =========================================================
   Header: shrink on scroll, progress bar, scroll-spy underline, menus
   ========================================================= */
const ink = $('.menu .ink'), spyMap = { top: 'top', strip: 'top', industries: 'top', about: 'about', services: 'services', shops: 'services', safety: 'safety', quality: 'quality', careers: 'careers', contact: 'contact' };
let spyOn = null;
function moveInk(el) { if (!el) { ink.style.opacity = 0; return; } const r = el.getBoundingClientRect(), p = el.parentNode.getBoundingClientRect(); ink.style.opacity = 1; ink.style.width = (r.width - 24) + 'px'; ink.style.transform = `translateX(${r.left - p.left + 12}px)`; }
function spy() {
  const y = innerHeight * 0.35; let id = null;
  for (const s of $$('main > section')) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) { id = s.id || 'top'; break; } }
  const key = spyMap[id] || null; if (key === spyOn) return; spyOn = key;
  $$('.menu [data-spy]').forEach(a => a.classList.toggle('on', a.dataset.spy === key)); moveInk(key ? $(`.menu [data-spy="${key}"]`) : null);
}
const bar = $('.progress i');
function onScroll() {
  const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
  document.body.classList.toggle('scrolled', y > 20); bar.style.transform = `scaleX(${H > 0 ? y / H : 0})`;
  spy(); svcScroll(); galScroll(); parallax();
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { spyOn = undefined; onScroll(); });
$$('.menu a').forEach(a => a.addEventListener('mouseenter', () => moveInk(a)));
$('.menu').addEventListener('mouseleave', () => moveInk(spyOn ? $(`.menu [data-spy="${spyOn}"]`) : null));

// mega menu + brochures drop: open on hover (mouse) or click; close when the pointer leaves the header
const mega = $('.mega'), drop = $('.drop'), megaBtn = $('.has-mega'), dropBtn = $('.has-drop');
let closeT = 0;
function openMenu(which) { clearTimeout(closeT); const m = which === 'mega', d = which === 'drop'; if (m && !mega.classList.contains('open')) snd.open(); mega.classList.toggle('open', m); drop.classList.toggle('open', d); megaBtn.setAttribute('aria-expanded', m); dropBtn.setAttribute('aria-expanded', d); mega.setAttribute('aria-hidden', !m); drop.setAttribute('aria-hidden', !d);
  if (d) { const r = dropBtn.getBoundingClientRect(); drop.style.left = Math.min(innerWidth - 290, r.left - 10) + 'px'; } }
const closeMenus = () => openMenu(null);
megaBtn.addEventListener('mouseenter', e => { openMenu('mega'); moveInk(megaBtn); }); dropBtn.addEventListener('mouseenter', () => { openMenu('drop'); moveInk(dropBtn); });
megaBtn.onclick = () => mega.classList.contains('open') ? closeMenus() : openMenu('mega'); dropBtn.onclick = () => drop.classList.contains('open') ? closeMenus() : openMenu('drop');
$$('.menu > a').forEach(a => a.addEventListener('mouseenter', () => { closeT = setTimeout(closeMenus, 120); }));
$('.hdr').addEventListener('mouseleave', () => { closeT = setTimeout(closeMenus, 250); });
$('.hdr').addEventListener('mouseenter', () => clearTimeout(closeT));
addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenus(); closePanel(); setMobile(false); closePop(); } });
$$('.mtile').forEach(t => t.onclick = () => { closeMenus(); goService(+t.dataset.i); });
mega.querySelector('.more').addEventListener('click', closeMenus);

// mobile menu
function setMobile(on) { document.body.classList.toggle('mopen', on); $('.burger').setAttribute('aria-expanded', on); $('.mnav').setAttribute('aria-hidden', !on); if (on) snd.open(); }
$('.burger').onclick = () => setMobile(!document.body.classList.contains('mopen'));
$$('.mnav a').forEach(a => a.addEventListener('click', () => setMobile(false)));
$$('.mnav-grid button').forEach(b => b.onclick = () => { setMobile(false); goService(+b.dataset.i); });
$$('[data-svc]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goService(+a.dataset.svc); }));

/* =========================================================
   Particle engine (fixed canvas behind the page)
   ========================================================= */
const engine = createEngine($('#scene'));
const stages = { hero: $('#hero-stage'), svc: $('#svc-stage'), loc: $('#loc-stage') };
let active = null, svcIdx = 0;
function chooseStage() {
  let best = null, bestA = 0;
  for (const k in stages) { const r = stages[k].getBoundingClientRect(), vis = Math.max(0, Math.min(innerHeight, r.bottom) - Math.max(0, r.top)); if (vis > bestA) { bestA = vis; best = k; } }
  if (bestA < 4) best = null;
  if (best === active) return; const prev = active; active = best;
  if (!best) { engine.setStage(null); return; }
  engine.setStage(stages[best], { flat: best === 'loc', snap: !prev, spin: best === 'hero' ? 0.12 : 0.18, zoom: best === 'hero' ? (innerWidth < 760 ? 1.45 : 1.2) : 1, fade: best === 'hero' ? 2.0 : 0, clip: stages[best].closest('section') });
  if (best === 'hero' && introDone) engine.setShape('plant', 1.6);
  if (best === 'svc') engine.setShape(SERVICES[svcIdx].model, 1.6);
  if (best === 'loc') { engine.setShape('map', 1.8); showPins(); }
}
addEventListener('scroll', chooseStage, { passive: true }); addEventListener('resize', chooseStage);

// opening: the PMI logo in the hero breaks into particles that build the refinery
let introDone = false;
{ const logo = $('.hero-logo'); const go = () => { chooseStage(); let ok = false;
    if (active === 'hero' && scrollY < innerHeight * 0.5) { try { ok = engine.opening(logo, logo); } catch (e) { ok = false; } }
    if (!ok) engine.setShape(active === 'svc' ? SERVICES[svcIdx].model : active === 'loc' ? 'map' : 'plant', 1.5);
    setTimeout(() => logo.classList.add('gone'), ok ? 80 : 0); introDone = true; };
  const start = () => setTimeout(go, 450); if (logo.complete && logo.naturalWidth) start(); else { logo.onload = start; logo.onerror = () => { introDone = true; chooseStage(); }; } }

/* =========================================================
   Services: sticky section, one line of work per stretch of scroll
   ========================================================= */
const svc = $('#services'), items = $$('.svc-item'), navBtns = $$('.svc-nav button'), big = $('.svc-big');
function setSvc(i) {
  if (i === svcIdx && items[i].classList.contains('on')) return; const prev = svcIdx; svcIdx = i;
  items.forEach((el, k) => { el.classList.toggle('on', k === i); el.classList.toggle('out', k === prev && k !== i); if (k !== prev) el.classList.remove('out'); });
  navBtns.forEach((b, k) => b.classList.toggle('on', k === i)); $('.svc-n').textContent = '0' + (i + 1); big.textContent = '0' + (i + 1);
  if (active === 'svc') { engine.setShape(SERVICES[i].model, 1.7); snd.morph(); }
}
function svcScroll() { const r = svc.getBoundingClientRect(), span = svc.offsetHeight - innerHeight, p = Math.min(0.9999, Math.max(0, -r.top / span)); setSvc(Math.floor(p * SERVICES.length)); }
function goService(i) { const span = svc.offsetHeight - innerHeight, y = svc.getBoundingClientRect().top + scrollY + span * (i + 0.5) / SERVICES.length; scrollTo({ top: y, behavior: 'smooth' }); }
navBtns.forEach(b => b.onclick = () => goService(+b.dataset.i));
items[0].classList.add('on');
$$('[data-open]').forEach(b => b.onclick = () => openPanel(+b.dataset.open));

// full-scope panel
function openPanel(i) {
  const s = SERVICES[i];
  $('.panel-body').innerHTML = `<div class="p-hero${s.photo ? '' : ' noimg'}">${s.photo ? `<img src="${s.photo}" alt="" onerror="this.parentNode.classList.add('noimg');this.remove()">` : ''}<div class="p-t"><p>0${i + 1} / 08 · ${s.kick}</p><h3>${s.name}</h3></div></div>
    <div class="p-in"><p>${s.d}</p><div class="p-groups">${s.groups.map(([h, a], k) => `<section style="--d:${0.25 + k * 0.07}s"${a.length > 8 && s.groups.length % 2 ? ' class="wide"' : ''}><h5>${h}</h5><ul>${a.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>
    <div class="p-cta"><a class="btn btn-red" href="mailto:bids@palaciosmarineindustrial.com?subject=${encodeURIComponent(s.name + ' quote request')}">Request a Quote</a>${i < SERVICES.length - 1 ? `<button class="btn btn-line" data-next="${i + 1}">Next: ${SERVICES[i + 1].short_name || SERVICES[i + 1].name}</button>` : ''}</div></div>`;
  $('.panel-body').scrollTop = 0; document.body.classList.add('panel-open'); $('.panel').setAttribute('aria-hidden', false); snd.open();
  const nx = $('.panel [data-next]'); if (nx) nx.onclick = () => { openPanel(+nx.dataset.next); goService(+nx.dataset.next); };
}
function closePanel() { if (!document.body.classList.contains('panel-open')) return; document.body.classList.remove('panel-open'); $('.panel').setAttribute('aria-hidden', true); snd.close(); }
$('.panel-x').onclick = closePanel; $('.scrim').onclick = closePanel;

/* =========================================================
   Gallery: vertical scroll drives the photo strip sideways; careers photo parallax
   ========================================================= */
const gal = $('#experience'), track = $('.gal-track');
function galScroll() { const r = gal.getBoundingClientRect(), span = gal.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -r.top / span)), w = track.scrollWidth - innerWidth; track.style.transform = `translate3d(${(-Math.max(0, w) * p).toFixed(1)}px,0,0)`; }
const carBg = $('.car-bg');
function parallax() { const r = carBg.parentNode.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; carBg.style.transform = `translate3d(0,${((r.top + r.height / 2 - innerHeight / 2) * -0.12).toFixed(1)}px,0)`; }

/* =========================================================
   Locations map: particle map of the Gulf Coast with pins; tap a state to move in, tap a pin for its window
   ========================================================= */
const loc = $('#locations'), pinsEl = $('.pins'), hit = $('.map-hit'), pop = $('.pop'), hint = $('.map-hint');
const FOCUS = { TX: 'Texas', LA: 'Louisiana', AL: 'Alabama', JM: 'Jamaica' };
let pins = [], focus = null, popK = -1;
$('.chips').innerHTML = `<button data-s="" class="on">All</button>` + Object.entries(FOCUS).map(([c, n]) => `<button data-s="${c}">${n}</button>`).join('');
$('.loc-list').innerHTML = CITIES.map(([n], k) => `<li><button data-k="${k}" class="${LOCINFO[n].hq ? 'hq' : ''}">${n.replace(', Jamaica', '')}<small>${LOCINFO[n].hq ? 'HQ' : CITY_ST[k]}</small></button></li>`).join('');
pinsEl.innerHTML = CITIES.map(([n], k) => `<div class="pin${LOCINFO[n].hq ? ' hq' : ''}"><button style="--d:${k * 0.07}s" aria-label="${n}"><svg viewBox="0 0 24 32"><path d="M12 31C12 31 2 18.5 2 11.5a10 10 0 0 1 20 0C22 18.5 12 31 12 31z"/><circle cx="12" cy="11.5" r="3.6" fill="#fff" stroke="none"/></svg></button><span style="left:${PL[k][0]}px;top:${PL[k][1] + 0}px${PL[k][2] ? ';transform:translate(-100%,-50%)' : ''}">${n}</span></div>`).join('');
pins = $$('.pin');
function showPins() { pins.forEach(p => { p.classList.remove('show'); const b = p.querySelector('button'); b.style.animation = 'none'; b.offsetWidth; b.style.animation = ''; setTimeout(() => p.classList.add('show'), 600); }); }
function hintText() { hint.textContent = focus ? (touch ? 'Drag to move · pinch to zoom · double tap to reset' : 'Drag to move · ctrl + scroll to zoom · double click to reset') : (touch ? 'Tap a state or a pin' : 'Click a state or a pin'); loc.classList.toggle('zoomed', engine.map.tk > 1.05); }
hintText();
const cityPt = k => engine.SH.map && engine.SH.map.city(CITIES[k][1], CITIES[k][2]);
function setFocus(code) {
  closePop(); const m = engine.map; $$('.chips button').forEach(b => b.classList.toggle('on', b.dataset.s === (code || '')));
  if (!code || !engine.SH.map) { focus = null; m.tx = 0; m.ty = 0; m.tk = 1; hintText(); return; }
  const pts = CITIES.map((c, k) => k).filter(k => CITY_ST[k] === code).map(cityPt), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), r = stages.loc.getBoundingClientRect(), p1 = engine.ppu() / m.k;
  const fitK = pts.length > 1 ? Math.min(r.width * 0.6 / ((x1 - x0) * p1), r.height * 0.55 / ((y1 - y0) * p1 * 0.95)) : 2.6;
  focus = code; m.tx = (x0 + x1) / 2; m.ty = (y0 + y1) / 2; m.tk = Math.max(1.4, Math.min(code === 'TX' ? 1.9 : 2.6, fitK)); snd.open(); hintText();
}
$$('.chips button').forEach(b => b.onclick = () => setFocus(b.dataset.s || null));
$$('.loc-list button').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (focus !== CITY_ST[k]) setFocus(CITY_ST[k]); setTimeout(() => openPop(k), 650); });
$$('.mz button').forEach(b => b.onclick = () => { const m = engine.map, z = b.dataset.z; if (z === 'home') { setFocus(null); return; } m.tk = Math.max(1, Math.min(5, m.tk * (z === 'in' ? 1.5 : 1 / 1.5))); if (m.tk <= 1.01) setFocus(null); else { focus = focus || 'free'; hintText(); } });
pins.forEach((p, k) => p.querySelector('button').addEventListener('click', e => { e.stopPropagation(); if (popK === k) { closePop(); return; } openPop(k); }));
function openPop(k) {
  const [n] = CITIES[k], info = LOCINFO[n]; popK = k; pins.forEach((p, j) => p.classList.toggle('sel', j === k)); $$('.loc-list button').forEach(b => b.classList.toggle('sel', +b.dataset.k === k));
  pop.innerHTML = `<button class="pop-x" aria-label="Close">×</button><div class="pop-h"><p>${info.hq ? 'Corporate office · ' : ''}${info.st}</p><h4>${n.replace(', Jamaica', '')}</h4></div><div class="pop-b">${info.rows.length ? `<ul>${info.rows.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>` : `<p style="margin-bottom:14px">PMI location serving the region.</p>`}<a class="btn btn-red" href="mailto:bids@palaciosmarineindustrial.com?subject=${encodeURIComponent('Quote request – ' + n)}">Request a Quote</a></div>`;
  pop.querySelector('.pop-x').onclick = closePop; pop.classList.add('open'); pop.setAttribute('aria-hidden', false); snd.open(); placePop();
}
function closePop() { if (popK < 0) return; popK = -1; pop.classList.remove('open'); pop.setAttribute('aria-hidden', true); pins.forEach(p => p.classList.remove('sel')); $$('.loc-list button').forEach(b => b.classList.remove('sel')); }
function placePop() { if (popK < 0) return; const lr = loc.getBoundingClientRect(), p = pins[popK], x = p._x - lr.left, y = p._y - lr.top, W = pop.offsetWidth, H = pop.offsetHeight; let px = Math.min(lr.width - W - 10, Math.max(10, x - W / 2)), py = y - 48 - H; if (py < 70) py = Math.min(lr.height - H - 10, y + 14); pop.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`; }
engine.onFrame(() => {
  if (active !== 'loc' || !engine.SH.map) return; const sr = stages.loc.getBoundingClientRect();
  pins.forEach((p, k) => { const [x, y] = engine.project(cityPt(k)); p._x = x; p._y = y; const out = x < sr.left - 20 || x > sr.right + 20 || y < sr.top - 20 || y > sr.bottom + 20; p.style.visibility = out ? 'hidden' : ''; p.style.transform = `translate(${(x - sr.left).toFixed(1)}px,${(y - sr.top).toFixed(1)}px)`; });
  placePop();
});
// map gestures: tap a state, drag to pan once zoomed, pinch / ctrl+wheel to zoom, double tap to reset
const g = { down: false, x: 0, y: 0, moved: false, pinch: null };
const unitsPerPx = () => 1 / engine.ppu();
hit.addEventListener('pointerdown', e => { g.down = true; g.x = e.clientX; g.y = e.clientY; g.moved = false; g.id = e.pointerId; });
addEventListener('pointermove', e => { if (!g.down || g.pinch || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.moved && Math.hypot(dx, dy) < 6) return; g.moved = true; const m = engine.map; if (m.tk <= 1.05) return; const u = unitsPerPx(); m.tx -= dx * u; m.ty += dy * u / 0.955; m.x = m.tx; m.y = m.ty; g.x = e.clientX; g.y = e.clientY; });
addEventListener('pointerup', e => { if (!g.down || e.pointerId !== g.id) return; g.down = false; if (g.moved || g.pinch) return;
  const p = engine.unproject(e.clientX, e.clientY); if (!p || !engine.SH.map) return; const code = engine.SH.map.state(p[0], p[1]); closePop(); if (code && FOCUS[code] && code !== focus) setFocus(code); });
let lastTap = 0;
hit.addEventListener('dblclick', e => { e.preventDefault(); setFocus(null); });
hit.addEventListener('touchstart', e => { if (e.touches.length === 2) { const [a, b] = e.touches; g.pinch = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), k: engine.map.tk }; } else { const now = performance.now(); if (now - lastTap < 300) { setFocus(null); lastTap = 0; } else lastTap = now; } }, { passive: true });
hit.addEventListener('touchmove', e => { if (!g.pinch || e.touches.length < 2) return; e.preventDefault(); const [a, b] = e.touches, d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); engine.map.tk = Math.max(1, Math.min(5, g.pinch.k * d / g.pinch.d)); if (!focus) focus = 'free'; hintText(); }, { passive: false });
hit.addEventListener('touchend', e => { if (e.touches.length < 2 && g.pinch) { setTimeout(() => { g.pinch = null; }, 50); if (engine.map.tk <= 1.02) setFocus(null); } });
hit.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); const m = engine.map; m.tk = Math.max(1, Math.min(5, m.tk * Math.exp(-e.deltaY * 0.01))); if (m.tk <= 1.01) setFocus(null); else { focus = focus || 'free'; hintText(); } }, { passive: false });
addEventListener('pointerdown', e => { if (popK >= 0 && !e.target.closest('.pop') && !e.target.closest('.pin') && !e.target.closest('.loc-list')) closePop(); });

onScroll(); chooseStage();
window.__d3 = { engine, goService, openPanel, setFocus };

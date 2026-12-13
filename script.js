/* ===== EDIT THESE DETAILS =====
   Any text can be a plain string or { en: "...", te: "..." }. */
const CONFIG = {
  defaultLang: "en",                         // "en" or "te" (guests' phone language or last choice overrides)
  hostLine: { en: "Mrs. Shobha rani & Mr. Raghava reddy", te: "శ్రీమతి శోభ రాణి & శ్రీ రాఘవ రెడ్డి " },
  hosts: [
    { name: { en: "Raghava reddy", te: "రాఘవ రెడ్డి" }, phone: "+91 9441419851" },
    { name: { en: "Family contact", te: "కుటుంబ సభ్యులు" }, phone: "+91 9505712807" }
  ],
  start: "2026-12-30T03:35:00+05:30",        // house entry: the countdown runs to this
  end: "2026-12-30T15:00:00+05:30",          // calendar event end
  // calendarStart: "2026-12-30T07:00:00+05:30",   // optional: use if guests join later than the house entry
  events: [
    { icon: "kalasam", title: { en: "House Entry (Griha Pravesham)", te: "గృహప్రవేశం" }, from: "2026-12-30T03:35:00+05:30", to: "2026-12-30T04:45:00+05:30", panchangam: true,
      desc: { en: "Entering the new home at the auspicious muhurtham.", te: "శుభ ముహూర్తంలో నూతన గృహప్రవేశం." } },
    { icon: "homam", title: { en: "Navagraha Pooja, Homam & Kalyanam", te: "నవగ్రహ పూజ, హోమం & కళ్యాణం" }, from: "2026-12-30T07:00:00+05:30" },
    { icon: "pooja", title: { en: "Sri Satyanarayana Pooja", te: "శ్రీ సత్యనారాయణ స్వామి పూజ" }, from: "2026-12-30T11:00:00+05:30" },
    { icon: "lunch", title: { en: "Traditional Lunch", te: "విందు భోజనం" }, from: "2026-12-30T13:00:00+05:30", onwards: true,
      desc: { en: "A traditional feast served with love, and thamboolam for every guest.", te: "ప్రేమతో వడ్డించే సంప్రదాయ విందు; అతిథులందరికీ తాంబూలం." } }
  ],
  panchangam: { tithi: "", nakshatra: "", lagnam: "" },   // e.g. tithi: { en: "Shukla Panchami", te: "శుక్ల పంచమి" }; hidden when empty
  mapEmbed: "",                              // best option: in Google Maps choose Share > Embed a map, copy the HTML and paste it here between the quotes
  mapCoords: "",                             // recommended: exact spot for the map, e.g. "16.1234, 77.5678" (in Google Maps, right-click the exact spot and tap the numbers to copy)
  venueName: "Ragahava Nilayam",
  address: " Mittadoddi, Ghattu, Jogulamba Gadwal, Telangana, 509127",
  notes: [{en:"near venkateshware temple, opposite to govt school",
          te: "వేంకటేశ్వర స్వామి గుడి దగ్గర, ప్రభుత్వ పాఠశాలకు ఎదురుగా"
        }], // e.g landmark [{en: "Parking available on the street", te: "వీధిలో పార్కింగ్ ఉంది" }]
  
  mapsLink: "https://www.google.com/maps/place/Raghava+Nilayam/@16.042542,77.586726,15z/data=!4m6!3m5!1s0x3bb61900321b8ecb:0x8fdf62e6fbd0f547!8m2!3d16.0425423!4d77.5867263!16s%2Fg%2F11_11ghtf7?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D"
};
/* ================================ */

const T = {
en: {
  nHome:"Home",nCount:"Countdown",nSched:"Schedule",nVenue:"Venue",nContact:"Contact",
  invoke:"॥ Sri Ganeshaya Namah ॥",invokeSub:"Warm welcome",h1:"The Kampati's House warming Ceremony",
  hostedLbl:"Cordially invite you & your family to grace the occasion of our Griha Pravesh ceremony",at:"At",ph:"Ph.: ",muh:"Muhurtham at ",
  cdTitle:"Counting down to the day",dDays:"Days",dHours:"Hours",dMin:"Minutes",dSec:"Seconds",cdToday:"Today is the day. Please join us.",cdAfter:"Thank you for blessing our home.",
  wTitle:"With joy in our hearts",
  wBody:"A house truly becomes a home only when graced by the footsteps of loved ones. We warmly invite you and your family to join us for our Griha Pravesh ceremony, partake in the sacred puja, share a festive meal with us, and shower your blessings upon our new abode. Your presence and good wishes mean the world to us as we begin this new chapter.",
  wGift:"",wSign:"With love, ",
  sTitle:"The day’s schedule",s1Title:"Griha Pravesh & Puja",s1Desc:"Entering the new home at the auspicious muhurtham, followed by the puja and the traditional boiling of milk in the new kitchen.",
  s2Title:"Traditional Lunch",s2Desc:"A traditional feast served with love, and thamboolam for every guest.",onwards:" onwards",
  tithi:"Tithi",nakshatra:"Nakshatra",lagnam:"Lagnam",
  vTitle:"Find our new home",mapBtn:"Open in Google Maps",icsBtn:"Save to Calendar",
  cTitle:"Need directions?",call:"Call {n}",share:"Share this invitation",shareMsg:"You are warmly invited to our Griha Pravesh on {d}. Details: ",
  foot:"Your presence is the greatest blessing.",toggle:"తెలుగు"},
te: {
  nHome:"హోమ్",nCount:"సమయం",nSched:"కార్యక్రమం",nVenue:"వేదిక",nContact:"సంప్రదింపు",
  invoke:"॥ శ్రీ గణేశాయ నమః ॥",invokeSub:"శుభ స్వాగతం",h1:"కంపాటి వారి నూతన గృహ ప్రవేశ ఆహ్వానం",
  hostedLbl:"మిమ్మల్ని సకుటుంబ సపరివార సమేతంగా మా నూతన గృహప్రవేశ వేడుకకు సాదరంగా ఆహ్వానిస్తున్నాము",at:"వేదిక:",ph:"ఫోన్: ",muh:"శుభ ముహూర్తం: ",
  cdTitle:"శుభ దినానికి మిగిలిన సమయం",dDays:"రోజులు",dHours:"గంటలు",dMin:"నిమిషాలు",dSec:"సెకన్లు",cdToday:"ఈరోజే శుభదినం. దయచేసి విచ్చేయండి.",cdAfter:"మా ఇంటిని ఆశీర్వదించినందుకు ధన్యవాదాలు.",
  wTitle:"ఆనందంతో ఆహ్వానిస్తున్నాం",
  wBody:"మనసున్న మనుషులు, ఆత్మీయుల అడుగులతోనే ఏ ఇల్లయినా నిజమైన ఇల్లుగా మారుతుంది. మేము నిర్మించుకున్న ఈ నూతన గృహప్రవేశ వేడుకకు మీరు సకుటుంబ సపరివార సమేతంగా విచ్చేసి, పూజా కార్యక్రమాలలో పాల్గొని, విందు స్వీకరించి మమ్మల్ని ఆశీర్వదించాలని మనస్ఫూర్తిగా కోరుకుంటున్నాము. మా ఈ కొత్త ప్రయాణంలో మీ అందరి ఆశీస్సులు మాకు ఎంతో ముఖ్యం.",
  wGift:"",wSign:"ఇట్లు, ఆహ్వానించువారు: ",
  sTitle:"కార్యక్రమ వివరాలు",s1Title:"గృహప్రవేశం & పూజ",s1Desc:"శుభ ముహూర్తంలో గృహప్రవేశం, ఆ తరువాత పూజ, కొత్త వంటింట్లో పాలు పొంగించడం.",
  s2Title:"విందు భోజనం",s2Desc:"ప్రేమతో వడ్డించే సంప్రదాయ విందు; అతిథులందరికీ తాంబూలం.",onwards:" నుండి",
  tithi:"తిథి",nakshatra:"నక్షత్రం",lagnam:"లగ్నం",
  vTitle:"మా కొత్త ఇల్లు ఇక్కడ",mapBtn:"గూగుల్ మ్యాప్స్‌లో తెరవండి",icsBtn:"క్యాలెండర్‌లో సేవ్ చేయండి",
  cTitle:"దారి తెలియకపోతే సంప్రదించండి",call:"{n}కు కాల్ చేయండి",share:"ఈ ఆహ్వానాన్ని పంచుకోండి",shareMsg:"{d} న జరిగే మా గృహప్రవేశానికి మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాం. వివరాలు: ",
  foot:"మీ రాకే మాకు గొప్ప ఆశీర్వాదం.",toggle:"English"}
};

const $ = id => document.getElementById(id);
const store = { get(){ try { return localStorage.getItem("lang"); } catch(e){ return null; } }, set(v){ try { localStorage.setItem("lang", v); } catch(e){} } };
const q = new URLSearchParams(location.search).get("lang");
let lang = (q === "te" || q === "en") ? q : (store.get() || ((navigator.language || "").toLowerCase().startsWith("te") ? "te" : CONFIG.defaultLang));
if (lang !== "te") lang = "en";
const t = (k, v) => { let s = T[lang][k]; if (v) for (const x in v) s = s.replace("{" + x + "}", v[x]); return s; };
const L = o => (typeof o === "string") ? o : (o[lang] || o.en || "");
const loc = () => lang === "te" ? "te-IN" : "en-IN";
const tz = { timeZone: "Asia/Kolkata" };
const start = new Date(CONFIG.start);
const fmtT = d => new Date(d).toLocaleTimeString("en-IN", { ...tz, hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s?(am|pm)/i, m => " " + m.trim().toUpperCase());
const dateStr = () => start.toLocaleDateString(loc(), { ...tz, day: "numeric", month: "long", year: "numeric" });
const fullAddr = CONFIG.venueName + ", " + CONFIG.address;
let over = false;

// decorative: mandala
(function(){
  let s = "";
  for (let i = 0; i < 12; i++) s += `<ellipse cx="0" cy="-120" rx="26" ry="70" transform="rotate(${i*30})"/><ellipse cx="0" cy="-165" rx="12" ry="30" transform="rotate(${i*30+15})"/>`;
  $("mg").innerHTML = s + '<circle r="40"/><circle r="60"/><circle r="190"/><circle r="196"/>';
})();

const ICONS = {
  kalasam: '<path d="M8 11c-2 3-1.5 8 1 10h6c2.5-2 3-7 1-10z"/><path d="M8 11h8"/><circle cx="12" cy="7.5" r="2.5"/><path d="M9.5 7.5C8 6 6.5 6 6 6.5M14.5 7.5C16 6 17.5 6 18 6.5"/>',
  homam: '<path d="M12 3c3 3 5 5.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2.5-5 .5 1.5 1.5 2 2.5 2 0-2-.5-4 0-6z"/><path d="M5 21h14"/>',
  pooja: '<path d="M4 14h16c0 4-3.5 7-8 7s-8-3-8-7z"/><path d="M12 3c2 2.5 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3.5 3-6z"/>',
  lunch: '<path d="M3 15c3 4 15 4 18 0z"/><path d="M12 12V5M9 7l3-3 3 3M7 15c0-2 1.5-3 5-3s5 1 5 3"/>'
};
function render(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  $("langBtn").textContent = t("toggle");
  $("langBtn").setAttribute("aria-label", lang === "te" ? "Switch to English" : "తెలుగులోకి మార్చండి");
  const host = L(CONFIG.hostLine);
  const names = host.split(/\s+&\s+/);
  const stack = el => el.replaceChildren(...names.flatMap((p, i) => {
    const n = Object.assign(document.createElement("span"), { className: "nm", textContent: p });
    return i ? [Object.assign(document.createElement("span"), { className: "amp", textContent: "&" }), n] : [n];
  }));
  stack($("hostLine")); stack($("sigName"));
  $("heroDate").textContent = start.toLocaleDateString(loc(), { ...tz, weekday: "long" }) + ", " + dateStr();
  $("heroTime").textContent = t("muh") + fmtT(CONFIG.start);
  $("heroAt").textContent = CONFIG.venueName.trim() + ", " + CONFIG.address.trim();
  $("heroPh").textContent = t("ph") + CONFIG.hosts[0].phone;
  $("heroPh").href = "tel:" + CONFIG.hosts[0].phone.replace(/[^\d+]/g, "");
  $("events").replaceChildren(...CONFIG.events.map((ev, i) => {
    const c = document.createElement("article"); c.className = "card"; c.style.setProperty("--i", i);
    c.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[ev.icon] + '</svg>';
    c.append(Object.assign(document.createElement("h3"), { textContent: L(ev.title) }));
    c.append(Object.assign(document.createElement("div"), { className: "time", textContent: fmtT(ev.from) + (ev.to ? " – " + fmtT(ev.to) : "") + (ev.onwards ? t("onwards") : "") }));
    const pk = ev.panchangam ? ["tithi","nakshatra","lagnam"].filter(k => CONFIG.panchangam[k]) : [];
    if (pk.length) {
      const d = document.createElement("div"); d.className = "panch";
      pk.forEach(k => { const sp = document.createElement("span"), b = document.createElement("b"); b.textContent = t(k) + ": "; sp.append(b, L(CONFIG.panchangam[k])); d.append(sp); });
      c.append(d);
    }
    if (ev.desc) c.append(Object.assign(document.createElement("p"), { textContent: L(ev.desc) }));
    return c;
  }));
  $("addr").replaceChildren(Object.assign(document.createElement("b"), { textContent: CONFIG.venueName }), CONFIG.address);
  $("notes").replaceChildren(...CONFIG.notes.map(n => Object.assign(document.createElement("li"), { textContent: L(n) })));
  $("hostCards").replaceChildren(...CONFIG.hosts.map((h, i) => {
    const c = document.createElement("article"); c.className = "card"; c.style.setProperty("--i", i);
    const n = Object.assign(document.createElement("h3"), { textContent: L(h.name) });
    const p = Object.assign(document.createElement("p"), { textContent: h.phone });
    const a = Object.assign(document.createElement("a"), { className: "btn", href: "tel:" + h.phone.replace(/[^\d+]/g, ""), textContent: t("call", { n: L(h.name) }) });
    c.append(n, p, a); return c; }));
  $("shareBtn").href = "https://wa.me/?text=" + encodeURIComponent(t("shareMsg", { d: dateStr() }) + location.href.split(/[?#]/)[0] + "?lang=" + lang);
  $("footSmall").textContent = (lang === "te" ? "గృహప్రవేశం · " : "Griha Pravesh · ") + dateStr();
  document.title = (lang === "te" ? "గృహప్రవేశ శుభలేఖ · " : "Griha Pravesh · ") + host;
  if (over) tick();
}
$("mapBtn").href = CONFIG.mapsLink;
(function(){
  const box = document.querySelector(".map"), coords = (CONFIG.mapCoords || "").trim();
  const q = coords ? coords + "(" + CONFIG.venueName.trim() + ")" : fullAddr;
  let emb = (CONFIG.mapEmbed || "").trim();
  const srcMatch = emb.match(/src=["']([^"']+)["']/i); if (srcMatch) emb = srcMatch[1];
  emb = emb.replace(/&amp;/g, "&");
  if (!/^https:\/\/www\.google\.com\/maps\/embed/.test(emb)) emb = "";
  const url = emb || "https://maps.google.com/maps?q=" + encodeURIComponent(q) + "&z=" + (coords ? 17 : 15) + "&output=embed";
  let w = 0, timer;
  const load = () => {
    w = box.clientWidth;
    const f = document.createElement("iframe");
    f.id = "mapFrame"; f.title = "Map"; f.referrerPolicy = "no-referrer-when-downgrade"; f.allowFullscreen = true; f.src = url;
    box.replaceChildren(f);   // a brand-new iframe always draws the map at the box's current size
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: "400px" });
    io.observe(box);
  } else load();
  if ("ResizeObserver" in window) new ResizeObserver(() => {
    if (w && Math.abs(box.clientWidth - w) > 24) { clearTimeout(timer); timer = setTimeout(load, 300); }
  }).observe(box);
})();
$("langBtn").addEventListener("click", () => {
  lang = lang === "te" ? "en" : "te"; store.set(lang);
  if (reduceMotion) { render(); return; }
  const pg = document.querySelector(".page"); pg.classList.add("swap");
  setTimeout(() => { render(); requestAnimationFrame(() => pg.classList.remove("swap")); }, 230);
});

// motion helpers
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let burstWanted = false, burstDone = false, countdownSeen = false;
const flip = (el, v) => {
  v = String(v); if (el.textContent === v) return;
  el.textContent = v; if (reduceMotion) return;
  el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip");
};
function burst(){
  if (burstDone || reduceMotion) return; burstDone = true;
  const box = document.createElement("div"); box.className = "burst"; $("countdown").appendChild(box);
  const cols = ["#F2A81D", "#E8890C", "#FFC94A", "#D97706"];
  for (let i = 0; i < 26; i++) {
    const p = document.createElement("i"), a = Math.random() * Math.PI * 2, r = 90 + Math.random() * 170;
    p.className = "bp";
    p.style.cssText = `--s:${8 + Math.random() * 7}px;--c:${cols[i % 4]};--bx:${Math.cos(a) * r}px;--by:${Math.sin(a) * r * .8 - 30}px;--r:${Math.random() * 540 - 270}deg;animation-delay:${Math.random() * .25}s`;
    box.appendChild(p);
  }
  setTimeout(() => box.remove(), 2600);
}

// countdown
function tick(){
  const diff = start.getTime() - Date.now();
  if (diff <= 0) {
    over = true; $("cd").hidden = true; $("cdMsg").hidden = false;
    $("cdMsg").textContent = Date.now() < new Date(CONFIG.end).getTime() ? t("cdToday") : t("cdAfter");
    if (Date.now() < new Date(CONFIG.end).getTime()) { burstWanted = true; if (countdownSeen) burst(); }
    return false;
  }
  const pad = n => String(n).padStart(2, "0");
  flip($("cdD"), Math.floor(diff / 864e5));
  flip($("cdH"), pad(Math.floor(diff % 864e5 / 36e5)));
  flip($("cdM"), pad(Math.floor(diff % 36e5 / 6e4)));
  flip($("cdS"), pad(Math.floor(diff % 6e4 / 1e3)));
  return true;
}
render();
if (tick()) { const iv = setInterval(() => { if (!tick()) clearInterval(iv); }, 1000); }

// calendar file
$("icsBtn").addEventListener("click", () => {
  const z = d => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = s => s.replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Griha Pravesh Invitation//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT",
    "UID:" + z(CONFIG.start) + "-griha-pravesh@invitation","DTSTAMP:" + z(new Date()),"DTSTART:" + z(CONFIG.calendarStart || CONFIG.start),"DTEND:" + z(CONFIG.end),
    "SUMMARY:" + esc("Griha Pravesh · గృహప్రవేశం"),
    "DESCRIPTION:" + esc(CONFIG.events.map(ev => fmtT(ev.from) + " " + ev.title.en).join("\n") + "\nMap: " + CONFIG.mapsLink),
    "LOCATION:" + esc(fullAddr),"URL:" + CONFIG.mapsLink,
    "BEGIN:VALARM","TRIGGER:-P1D","ACTION:DISPLAY","DESCRIPTION:Griha Pravesh tomorrow","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  a.download = "griha-pravesh.ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

// scroll reveal
const rv = document.querySelectorAll(".rv,.door,.bd");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); if (x.target.id === "countdown") { countdownSeen = true; if (burstWanted) burst(); } } }), { threshold: .12 });
  rv.forEach(el => io.observe(el));
} else { rv.forEach(el => el.classList.add("on")); countdownSeen = true; }

// hero entrance cleanup (so the language fade can control opacity afterwards)
document.querySelectorAll(".in").forEach(e => e.addEventListener("animationend", ev => { if (ev.target === e) e.classList.remove("in"); }));

// falling petals in the hero (fewer on weaker phones, none with reduced motion)
(function(){
  if (reduceMotion || (navigator.deviceMemory && navigator.deviceMemory <= 1)) return;
  const box = $("petals"), poster = $("home");
  const weak = (navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory || 4) <= 2;
  const cols = ["#F2A81D", "#E8890C", "#FFC94A", "#D97706"], size = () => box.style.setProperty("--h", poster.offsetHeight + "px");
  size(); addEventListener("resize", size); addEventListener("load", size);
  for (let i = 0, n = weak ? 5 : 10; i < n; i++) {
    const p = document.createElement("i"); p.className = "petal";
    p.style.cssText = `--x:${Math.random() * 96}%;--s:${9 + Math.random() * 7}px;--c:${cols[i % 4]};--d:${11 + Math.random() * 8}s;--dl:${-Math.random() * 16}s;--dx:${Math.random() * 80 - 40}px`;
    box.appendChild(p);
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(es => box.classList.toggle("off", !es[0].isIntersecting)).observe(poster);
})();
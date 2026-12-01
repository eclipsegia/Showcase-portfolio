/* =========================================================
   Bouwt de pagina's op uit de gegevens in js/projecten.js.
   - index.html   → tracklist + platenkast
   - project.html → de detailpagina van één project (?id=01)
   ========================================================= */

const lijst = typeof PROJECTEN !== "undefined" ? PROJECTEN : [];
const KLEUREN = ["donker", "accent", "accent-2", "licht"];

/* ---------- Hulpfuncties ---------- */

// Maakt tekst veilig om in HTML te zetten (bijv. "<" of "&" in een beschrijving)
function veilig(tekst) {
  return String(tekst ?? "").replace(/[&<>"']/g, (teken) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[teken]);
}

const nummer = (i) => String(i + 1).padStart(2, "0");    // 0 → "01"
const kant = (i) => String.fromCharCode(65 + i);          // 0 → "A"
const linkNaar = (i) => `project.html?id=${nummer(i)}`;
const kleurVan = (p, i) => (KLEUREN.includes(p.kleur) ? p.kleur : KLEUREN[i % KLEUREN.length]);
const label = (p) => `S${p.semester}${p.nieuw ? " — NIEUW" : ""}`;

const KRUIS = `<svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" stroke-width="0.3" vector-effect="non-scaling-stroke"/><line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" stroke-width="0.3" vector-effect="non-scaling-stroke"/></svg>`;

// Volledige titel, bijv. "Project Livewall: Your place on the wall."
const volledigeTitel = (p) => (p.ondertitel ? `${p.naam}: ${p.ondertitel}` : p.naam);

// Platenhoes met vinyl
function plaatHTML(p, i, extraKlasse = "") {
  // Met een cover-afbeelding: de afbeelding vult de hele hoes
  if (p.cover) {
    return `
    <div class="plaat ${extraKlasse}">
      <div class="disc" aria-hidden="true"></div>
      <div class="hoes hoes--cover">
        <img src="${veilig(p.cover)}" alt="Cover van ${veilig(volledigeTitel(p))}">
      </div>
    </div>`;
  }
  return `
    <div class="plaat ${extraKlasse}">
      <div class="disc" aria-hidden="true"></div>
      <div class="hoes hoes--${kleurVan(p, i)}">
        ${KRUIS}
        <div class="hoes-top"><span>GIANNA BEENEN</span><span>${veilig(label(p))}</span></div>
        <div class="hoes-nr">${nummer(i)}</div>
        <div class="hoes-naam">${veilig(p.naam)}</div>
      </div>
    </div>`;
}

// Afbeelding, of een placeholder-vak als er nog geen src is
function afbeeldingHTML(a, klasse = "") {
  const beeld = a.src ? `<img src="${veilig(a.src)}" alt="${veilig(a.alt)}" loading="lazy">` : KRUIS;
  const onderschrift = a.onderschrift ? `<figcaption>[ ${veilig(a.onderschrift.toUpperCase())} ]</figcaption>` : "";
  return `<figure class="ph ${klasse}">${beeld}${onderschrift}</figure>`;
}

/* ---------- Homepage: tracklist ---------- */

function bouwTracklist() {
  const doel = document.querySelector("[data-tracklist]");
  if (!doel) return;
  doel.innerHTML = lijst.map((p, i) => `
    <a href="${linkNaar(i)}" class="track">
      <span class="track-nr">${nummer(i)}</span>
      <span class="track-naam">${veilig(p.naam)}</span>
      <span class="track-meta">S${veilig(p.semester)} / ${veilig(p.rol)} →</span>
    </a>`).join("");
}

/* ---------- Homepage: platenkast ---------- */

function bouwPlatenkast() {
  const doel = document.querySelector("[data-track]");
  if (!doel) return;
  doel.innerHTML = lijst.map((p, i) => `
    <article class="rec">
      ${plaatHTML(p, i)}
      <div>
        <div class="kant">Kant ${kant(i)} — Semester ${veilig(p.semester)} — ${veilig(p.periode)}</div>
        <h3>${veilig(p.naam)}${p.ondertitel ? ":" : ""}</h3>
        ${p.ondertitel ? `<p class="ondertitel">${veilig(p.ondertitel)}</p>` : ""}
        <p>${veilig(p.kort)}</p>
        <ol class="lijst">
          ${(p.tools || []).map((tool, j) => `<li><span>${kant(i)}${j + 1}</span><span>${veilig(tool)}</span></li>`).join("")}
        </ol>
        <a href="${linkNaar(i)}" class="knop">▶ Draai project ${nummer(i)}</a>
      </div>
    </article>`).join("");
}

/* ---------- Projectpagina ---------- */

function bouwProjectpagina() {
  const doel = document.querySelector("[data-project]");
  if (!doel) return;

  const id = new URLSearchParams(location.search).get("id");
  const i = lijst.findIndex((_, index) => nummer(index) === id);

  if (i === -1) {
    doel.innerHTML = `
      <section class="hero">
        <div class="label">[ FOUT 404 ]</div>
        <h1>Plaat niet<br>gevonden<span class="punt">.</span></h1>
        <a href="index.html#index" class="cta cta--vol" style="margin-top: 40px">← Terug naar alle projecten</a>
      </section>`;
    return;
  }

  const p = lijst[i];
  const vorige = (i - 1 + lijst.length) % lijst.length;
  const volgende = (i + 1) % lijst.length;
  const [eerste, ...overige] = p.afbeeldingen || [];
  const links = p.links || {};

  document.title = `${volledigeTitel(p)} — Gianna Beenen`;

  const bandTekst = `Nu speelt ✕ Project ${nummer(i)} ✕ Kant ${kant(i)} ✕ Semester ${veilig(p.semester)} ✕`;

  doel.innerHTML = `
    <section id="top" class="hero project-hero">
      <a href="index.html#index" class="terug">← Alle projecten</a>
      <div class="project-hero-grid">
        <div>
          <div class="label">[ PROJECT ${nummer(i)} / KANT ${kant(i)} / SEMESTER ${veilig(p.semester)} ]</div>
          <h1>${veilig(p.naam)}<span class="punt">${p.ondertitel ? ":" : "."}</span></h1>
          ${p.ondertitel ? `<p class="project-ondertitel">${veilig(p.ondertitel)}</p>` : ""}
        </div>
        ${plaatHTML(p, i, "plaat--speelt")}
      </div>
      <dl class="feiten">
        <div><dt>Semester</dt><dd>Semester ${veilig(p.semester)}</dd></div>
        <div><dt>Periode</dt><dd>${veilig(p.periode)}</dd></div>
        <div><dt>Mijn rol</dt><dd>${veilig(p.rol)}</dd></div>
        <div><dt>Team</dt><dd>${veilig(p.team)}</dd></div>
      </dl>
    </section>

    <div class="band" aria-hidden="true">
      <div class="band-rij"><span>${bandTekst}</span><span>${bandTekst}</span></div>
    </div>

    <section class="sectie licht" aria-labelledby="opdracht-titel">
      <div class="sectie-kop">
        <h2 id="opdracht-titel">De opdracht.</h2>
        <div class="sectie-nr">(01) — INTRO</div>
      </div>
      <p class="intro">${veilig(p.intro)}</p>
      <div class="twee-kol">
        <div class="blok">
          <h3>Het probleem.</h3>
          <p class="tekst">${veilig(p.probleem)}</p>
        </div>
        <div class="blok">
          <h3>Mijn aandeel.</h3>
          <p class="tekst">${veilig(p.aandeel)}</p>
          <ul class="tags">${(p.tools || []).map((t) => `<li>${veilig(t)}</li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <section class="sectie" aria-labelledby="proces-titel">
      <div class="sectie-kop">
        <h2 id="proces-titel">Het proces.</h2>
        <div class="sectie-nr">(02) — TRACKLIST</div>
      </div>
      <ol class="proces">
        ${(p.proces || []).map((stap, j) => `
          <li>
            <span class="proces-nr">${kant(i)}${j + 1}</span>
            <div><h3>${veilig(stap.titel)}</h3><p>${veilig(stap.tekst)}</p></div>
          </li>`).join("")}
      </ol>
    </section>

    <section class="sectie licht" aria-labelledby="resultaat-titel">
      <div class="sectie-kop">
        <h2 id="resultaat-titel">Het resultaat.</h2>
        <div class="sectie-nr">(03) — HOESFOTO'S</div>
      </div>
      ${eerste ? `<div class="galerij">
        ${afbeeldingHTML(eerste, "ph--breed")}
        ${overige.map((a) => afbeeldingHTML(a)).join("")}
      </div>` : ""}
      <div class="twee-kol">
        <div class="blok">
          <h3>Wat ik heb geleerd.</h3>
          <p class="tekst">${veilig(p.geleerd)}</p>
        </div>
        <div class="blok">
          <h3>Bekijk het zelf.</h3>
          ${links.demo || links.github ? `
            <div class="cta-rij" style="margin-top: 0">
              ${links.demo ? `<a href="${veilig(links.demo)}" class="cta cta--vol" target="_blank" rel="noopener">Live demo ↗</a>` : ""}
              ${links.github ? `<a href="${veilig(links.github)}" class="cta" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
            </div>`
          : `<p class="tekst">[Voeg links toe bij <code>links</code> in js/projecten.js]</p>`}
        </div>
      </div>
    </section>

    ${lijst.length > 1 ? `
    <nav class="project-nav" aria-label="Andere projecten">
      <a href="${linkNaar(vorige)}">
        <span class="mono">← Vorige plaat</span>
        <strong>${veilig(lijst[vorige].naam)}</strong>
      </a>
      <a href="${linkNaar(volgende)}">
        <span class="mono">Volgende plaat →</span>
        <strong>${veilig(lijst[volgende].naam)}</strong>
      </a>
    </nav>` : ""}`;
}

/* ---------- Platenkast: knoppen, toetsenbord en slepen ---------- */

function startPlatenkast() {
  const kast = document.querySelector("[data-track]");
  if (!kast || !kast.children.length) return;
  const teller = document.querySelector("[data-counter]");
  const totaal = kast.children.length;

  const stap = () => {
    const eerste = kast.firstElementChild;
    const gap = parseFloat(getComputedStyle(kast).columnGap) || 0;
    return eerste.getBoundingClientRect().width + gap;
  };
  const ga = (richting) => kast.scrollBy({ left: richting * stap(), behavior: "smooth" });
  const werkTellerBij = () => {
    const aanEinde = kast.scrollLeft + kast.clientWidth >= kast.scrollWidth - 4;
    const i = aanEinde ? totaal - 1 : Math.min(totaal - 1, Math.round(kast.scrollLeft / stap()));
    if (teller) teller.textContent = `${nummer(i)} / ${nummer(totaal - 1)}`;
  };

  werkTellerBij();
  kast.addEventListener("scroll", werkTellerBij, { passive: true });
  document.querySelector("[data-prev]")?.addEventListener("click", () => ga(-1));
  document.querySelector("[data-next]")?.addEventListener("click", () => ga(1));
  kast.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); ga(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); ga(-1); }
  });

  // Slepen met de muis (touch en trackpads swipen vanzelf)
  let slepen = null;
  let blokkeerKlik = false;
  kast.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    slepen = { x: e.clientX, start: kast.scrollLeft, bewogen: false };
    kast.style.scrollSnapType = "none";
    kast.style.cursor = "grabbing";
  });
  kast.addEventListener("pointermove", (e) => {
    if (!slepen) return;
    const dx = e.clientX - slepen.x;
    if (Math.abs(dx) > 5) slepen.bewogen = true;
    kast.scrollLeft = slepen.start - dx;
  });
  const stopSlepen = () => {
    if (!slepen) return;
    const bewogen = slepen.bewogen;
    slepen = null;
    kast.style.cursor = "";
    const s = stap();
    kast.scrollTo({ left: Math.round(kast.scrollLeft / s) * s, behavior: "smooth" });
    setTimeout(() => { kast.style.scrollSnapType = ""; }, 450);
    if (bewogen) { blokkeerKlik = true; setTimeout(() => { blokkeerKlik = false; }, 0); }
  };
  kast.addEventListener("pointerup", stopSlepen);
  kast.addEventListener("pointerleave", stopSlepen);
  // Voorkom dat een sleepbeweging per ongeluk een link opent
  kast.addEventListener("click", (e) => {
    if (blokkeerKlik) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  kast.addEventListener("dragstart", (e) => e.preventDefault());
}

/* ---------- Jaartal in de footer ---------- */

function zetJaartal() {
  document.querySelectorAll("[data-jaar]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Start ---------- */
bouwTracklist();
bouwPlatenkast();
bouwProjectpagina();
startPlatenkast();
zetJaartal();

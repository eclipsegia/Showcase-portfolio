/* =========================================================
   MIJN PROJECTEN
   ---------------------------------------------------------
   Dit is het enige bestand dat je hoeft aan te passen om je
   projecten te tonen. Elk project is één { ... } blok.

   - Nieuw project? Kopieer een blok, plak het onderaan en vul het in.
   - De volgorde hier = de volgorde op de site (01, 02, 03 ...).
   - Nummer, "Kant A/B/C" en vorige/volgende gaan automatisch.

   Velden:
     naam        Naam van het project
     ondertitel  (optioneel) Slogan/ondertitel, bijv. "Your place on the wall."
     cover       (optioneel) Afbeelding voor de platenhoes, bijv. "images/cover.png"
     semester    Getal, bijv. 1
     periode     Bijv. "Feb – Jun 2025" of "Lopend"
     rol         Jouw rol, bijv. "Front-end developer"
     team        Bijv. "Solo" of "Groep van 4"
     nieuw       true = label "NIEUW" op de hoes
     kleur       Kleur van de hoes: "donker", "accent", "accent-2" of "licht"
     kort        Korte beschrijving (op de homepage)
     tools       Lijst met tools/talen/methodes
     intro       Eén of twee zinnen bovenaan de projectpagina
     probleem    Wat was de opdracht/het probleem?
     aandeel     Wat heb jij gedaan?
     proces      Stappen: { titel: "...", tekst: "..." }
     afbeeldingen  { src: "images/bestand.jpg", alt: "beschrijving", onderschrift: "..." }
                   Laat src leeg ("") voor een placeholder-vak.
                   De eerste afbeelding wordt groot getoond.
     geleerd     Je reflectie
     links       { demo: "https://...", github: "https://..." } (leeg = geen knop)
   ========================================================= */

const PROJECTEN = [
  {
    naam: "Contact Page",
    ondertitel: "Een contactpagina voor Livewall",
    cover: "Images/Cover project 1.png",
    semester: 2,
    periode: "September - November 2025",
    rol: "UX/UI Designer",
    team: "Groep van 6",
    nieuw: false,
    kleur: "donker",
    kort: "We moesten de contactpagina van Livewall opnieuw ontwerpen, en het process van contact opnemen veranderen.",
    tools: ["Figma", "Affinity Designer", "Userflow"],
    intro: "De opdarchtgever Livewall wilde hun contactpagina anders hebben.",
    aandeel: "Ik heb geleerd wat fijn is voor de gebruiker, en hoe ik dit onderzoek. Hoe ik mijn onderzoek toepas in dit project.",
    proces: [
      { titel: "Onderzoek", tekst: "[Wat heb je uitgezocht? Denk aan doelgroep, bestaande oplossingen of technische mogelijkheden.]" },
      { titel: "Ontwerp", tekst: "[Schetsen, wireframes, prototypes: hoe kwam je tot je ontwerp en welke keuzes maakte je?]" },
      { titel: "Bouwen", tekst: "[Hoe heb je het gerealiseerd? Welke technieken heb je gebruikt en waar liep je tegenaan?]" },
      { titel: "Testen & opleveren", tekst: "[Hoe heb je getest, welke feedback kreeg je en wat heb je daarmee gedaan?]" }
    ],
    afbeeldingen: [
      { src: "", alt: "", onderschrift: "Eindresultaat" },
      { src: "", alt: "", onderschrift: "Schets / ontwerp" },
      { src: "", alt: "", onderschrift: "Detail" }
    ],
    geleerd: "[Reflecteer: wat ging goed, wat zou je een volgende keer anders doen en hoe ben je gegroeid?]",
    links: { demo: "", github: "" }
  },

  {
    naam: "[Naam van het project]",
    semester: 2,
    periode: "[Periode]",
    rol: "[Rol]",
    team: "[Solo / Groep van x]",
    nieuw: false,
    kleur: "accent",
    kort: "[Korte beschrijving: wat was de opdracht, wat heb jij gemaakt en wat heb je ervan geleerd?]",
    tools: ["[Onderdeel of tool]", "[Onderdeel of tool]", "[Onderdeel of tool]"],
    intro: "[Beschrijf in één of twee zinnen waar het project over gaat en voor wie je het maakte.]",
    probleem: "[Wat was de vraag van de opdrachtgever of docent? Welk probleem moest worden opgelost?]",
    aandeel: "[Wat heb jij precies gedaan? Benoem je taken en waar je verantwoordelijk voor was.]",
    proces: [
      { titel: "Onderzoek", tekst: "[Wat heb je uitgezocht?]" },
      { titel: "Ontwerp", tekst: "[Hoe kwam je tot je ontwerp?]" },
      { titel: "Bouwen", tekst: "[Hoe heb je het gerealiseerd?]" },
      { titel: "Testen & opleveren", tekst: "[Welke feedback kreeg je en wat deed je ermee?]" }
    ],
    afbeeldingen: [
      { src: "", alt: "", onderschrift: "Eindresultaat" },
      { src: "", alt: "", onderschrift: "Schets / ontwerp" },
      { src: "", alt: "", onderschrift: "Detail" }
    ],
    geleerd: "[Wat heb je geleerd?]",
    links: { demo: "", github: "" }
  },

  {
    naam: "Digital Thank You",
    ondertitel: "Your place on the wall.",
    cover: "images/livewall-cover.png",
    semester: 2,
    periode: "November - Oktober 2025",
    rol: "Front-end developer",
    team: "Groep van 5",
    nieuw: false,
    kleur: "accent-2",
    kort: "We kregen de opdracht om een bedankje te maken voor de klanten van Livewall. We hebben bedacht een tegel te maken zodat het een Nederlandse draai had.",
    tools: ["JavaScript", "CSS", "Figma"],
    intro: " We kregen de opdracht vanuit Livewall om een digitaal bedankje te maken voor hun. ",
    probleem: "Ze wilde van het bosje bloemen en chocolaatje af, En wilde iets dat meer bij deze tijd hoorde en wat met hun werk te maken had.",
    aandeel: "Ik heb geholpen met de omgeving ontwerpen en devlopen, ik heb het scherm met het gebouw gemaakt en een aantal voorbeeld tegels ontworpen.",
    proces: [
      { titel: "Onderzoek", tekst: "Ik heb uitgezogd hoe je een 3D model in visual studio code krijgt." },
      { titel: "Ontwerp", tekst: "We hebben samen gebrainstormed over verschillende idee:en en zijn op een Nederlands tegeltje gekomen." },
      { titel: "Bouwen", tekst: "We zijn vooral met behulp van AI aan het bouwen geweest. zelf hebben we wel aanpassingen gedaan." },
      { titel: "Testen & opleveren", tekst: "-" }
    ],
    afbeeldingen: [
      { src: "", alt: "", onderschrift: "Eindresultaat" },
      { src: "", alt: "", onderschrift: "Schets / ontwerp" },
      { src: "", alt: "", onderschrift: "Detail" }
    ],
    geleerd: "[Wat heb je geleerd?]",
    links: { demo: "", github: "https://github.com/Daafh07/DigitalThankYou" }
  },

  {
    naam: "[Naam van het project]",
    semester: 3,
    periode: "Lopend",
    rol: "[Rol]",
    team: "[Solo / Groep van x]",
    nieuw: true,
    kleur: "licht",
    kort: "[Korte beschrijving: wat was de opdracht, wat heb jij gemaakt en wat heb je ervan geleerd?]",
    tools: ["[Onderdeel of tool]", "[Onderdeel of tool]", "[Onderdeel of tool]"],
    intro: "[Beschrijf in één of twee zinnen waar het project over gaat en voor wie je het maakte.]",
    probleem: "[Wat was de vraag van de opdrachtgever of docent? Welk probleem moest worden opgelost?]",
    aandeel: "[Wat heb jij precies gedaan? Benoem je taken en waar je verantwoordelijk voor was.]",
    proces: [
      { titel: "Onderzoek", tekst: "[Wat heb je uitgezocht?]" },
      { titel: "Ontwerp", tekst: "[Hoe kwam je tot je ontwerp?]" },
      { titel: "Bouwen", tekst: "[Hoe heb je het gerealiseerd?]" },
      { titel: "Testen & opleveren", tekst: "[Welke feedback kreeg je en wat deed je ermee?]" }
    ],
    afbeeldingen: [
      { src: "", alt: "", onderschrift: "Eindresultaat" },
      { src: "", alt: "", onderschrift: "Schets / ontwerp" },
      { src: "", alt: "", onderschrift: "Detail" }
    ],
    geleerd: "[Wat heb je geleerd?]",
    links: { demo: "", github: "" }
  }
];

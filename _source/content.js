/* =====================================================================
   ysynko.de — ALL site text lives here. Edit this file, then run
       node build.js ../site
   and upload the contents of the output folder to the GitHub repository.
   Strings may contain <strong> for emphasis; nothing else.
   ===================================================================== */

const shared = {
  name: "Yaroslav Synko",
  domain: "https://ysynko.de",
  linkedin: "https://www.linkedin.com/in/yaroslavsynko/",
  // Source attribution: each public channel gets its own alias (create them in IONOS).
  emailWeb: "web@ysynko.de",          // contact button on the site
  emailLegal: "impressum@ysynko.de",  // Impressum + Datenschutz only

  // ---- Impressum data (§ 5 DDG) — must be a real, serviceable address ----
  legal: {
    street: "[Straße Hausnummer]",
    city: "[PLZ Ort]",
    country: "Deutschland",
    phone: "",            // optional second quick contact channel, e.g. "+49 …"; leave "" to omit
    vatId: "",            // USt-IdNr., only if one exists
    stand: "Dezember 2026",
  },
};

const en = {
  lang: "en",
  path: "/",
  meta: {
    title: "Yaroslav Synko | SAP Transformation & Portfolio Governance Executive",
    description: "SAP transformation and portfolio governance executive based in Germany. 25+ years in enterprise IT, 18+ years leading SAP S/4HANA programmes, PMO and CoE build-up across multi-country, regulated environments.",
    ogLocale: "en_GB",
  },
  ui: { skip: "Skip to content", langLabel: "Language", impressum: "Legal notice", privacy: "Privacy", backHome: "Back to the main page" },
  nav: [
    ["about", "Profile"], ["model", "Approach"], ["experience", "Experience"],
    ["recognition", "References"], ["mandate", "Target roles"], ["contact", "Contact"],
  ],

  hero: {
    label: "SAP Transformation · Portfolio Governance",
    claim: "Portfolios under control.",
    thesis: "I bring complex SAP and enterprise-transformation portfolios under control — aligning governance, delivery, business readiness and value realisation across multiple programmes and stakeholders.",
    intro: "25+ years in enterprise IT, 18+ of them leading SAP-driven transformations across regulated, multi-country environments. Based in Germany.",
    ctaPrimary: "View experience",
    ctaSecondary: "Get in touch",
    photoAlt: "Portrait of Yaroslav Synko",
  },

  proof: [
    ["25+", "years in enterprise IT"],
    ["18+", "years leading SAP transformations"],
    ["120+", "IT components governed in one portfolio"],
    ["40+", "programme and project managers led and mentored"],
    ["+35 pp", "margin within two years at Metinvest Digital"],
    ["Top 3", "PMO in Ukraine, PMOGA 2021–22"],
  ],

  about: {
    label: "Profile",
    title: "Where large transformations lose control, I restore it.",
    paragraphs: [
      "For more than two decades I have worked where SAP programmes, business units and delivery partners meet — the point at which large transformations usually lose control. My job is to restore it: a portfolio structure people can actually steer, governance that produces decisions, and delivery that reaches a stable go-live.",
      "I have built PMOs and Centres of Excellence from the ground up, led organisations of 100+ people directly and 1,000+ indirectly, and kept a portfolio of 120+ components on course through wartime disruption in Ukraine. Today I work on multi-country SAP S/4HANA programmes from Germany.",
    ],
  },

  model: {
    label: "Approach",
    title: "From environment to proof",
    intro: "The experience below is not a list of separate services. It is the chain of evidence behind the statement above — each layer supports the next.",
    items: [
      ["SAP", "The transformation environment", "18+ years inside SAP ERP and S/4HANA landscapes — the technical and process reality every governance decision has to work with.", "SAP S/4HANA, ECC, Cloud ALM · multi-country roll-outs"],
      ["Portfolio & PMO", "The control mechanism", "PMOs and Centres of Excellence built from the ground up, so that a portfolio becomes something that can actually be steered.", "120+ IT components governed · 3 PMO / CoE units built"],
      ["Programme delivery", "The capability to execute", "Multi-country SAP roll-outs, localisations and hypercare — carried through to go-live, not just planned.", "Roll-outs across Ukraine, Poland, Italy, Turkey, the EU, the USA and Central Asia"],
      ["Governance", "The quality of decisions", "KPI frameworks, steering routines and executive reporting that give boards fact-based trade-offs instead of noise.", "RtB / CtB model · executive KPI and PMIS frameworks"],
      ["Mentoring", "Scaling management capacity", "Management capability does not scale on its own. It is built by coaching the people who run the programmes.", "40+ PMs mentored · 100+ direct, 1,000+ indirect"],
      ["Business readiness & cutover", "Proof that change lands", "Where governance and delivery prove themselves: readiness, cutover and hypercare through to stable operations.", "Multi-year SAP roll-outs stabilised through go-live and hypercare"],
    ],
  },

  experience: {
    label: "Career",
    title: "Experience",
    roles: [
      {
        period: "03/2024 – today", company: "De7 Partner", meta: "SAP consulting · interim / advisory",
        role: "Interim Portfolio & SAP Transformation Lead",
        bullets: [
          "<strong>SAP S/4HANA governance:</strong> advising multi-country transformation portfolios across Ukraine, Turkey, Poland and the wider EU, with a focus on governance stability, localisation and GxP / SOX regulatory readiness.",
          "<strong>Interim country lead:</strong> coordinating Finance, Supply Chain, HR, localisation and vendor dependencies; translating programme status into steering decisions and readiness views.",
          "<strong>SAP Cloud ALM adoption:</strong> replacing fragmented spreadsheet tracking with structured requirements, backlog, test execution and reporting — and training customer and partner teams to use it.",
        ],
        tags: ["SAP S/4HANA", "SAP Cloud ALM", "HCM · IBP · Localisation", "Regulated delivery"],
      },
      {
        period: "09/2021 – 03/2024", company: "Metinvest Digital", meta: "IT arm of an industrial group · full-time",
        role: "Head of PMO / Delivery Director",
        bullets: [
          "<strong>Enterprise PMO:</strong> built and led a PMO governing 120+ IT components across 7 lines of business, with a team of 40+ programme, project and portfolio managers.",
          "<strong>Portfolio model:</strong> introduced Run-the-Business / Change-the-Business segmentation during an M&A restructuring and launched a portfolio management information system with executive KPIs.",
          "<strong>Crisis stabilisation:</strong> kept delivery running through wartime disruption — relocated teams, rebuilt governance and refocused the portfolio on 30–40 high-value initiatives, lifting margin by 35 percentage points over two years.",
          "<strong>SAP sub-portfolio:</strong> multi-year SAP CRM / ERP roll-outs in Ukraine, Poland and Italy; custom development programmes on SAP products and OpenText.",
        ],
        tags: ["PMO build-up", "RtB / CtB", "Crisis governance", "PMIS"],
      },
      {
        period: "09/2016 – 08/2021", company: "Infopulse", meta: "IT service provider",
        role: "Portfolio / Delivery Manager",
        bullets: [
          "Directed multi-country SAP S/4HANA and ERP programmes across the EU, the USA, Turkey and Central Asia, in energy, pharma, manufacturing, mining, retail and the public sector.",
          "Coordinated SAP product development with SAP Labs in Germany and the USA, including S/4HANA Oil & Gas functionality across six release cycles.",
          "Delivered an SAP Predictive Analytics programme for an energy company from proof of concept to production, reaching around 93 % forecast accuracy on real market data.",
        ],
        tags: ["SAP S/4HANA", "Multi-country roll-outs", "Predictive Analytics", "Bids & pre-sales"],
      },
      {
        period: "03/2014 – 12/2016", company: "Ageless", meta: "Consulting",
        role: "Project & Programme Manager",
        bullets: [
          "Established PMO and portfolio management for an enterprise group in mining and mill production.",
          "Led the Ukraine and Kazakhstan country streams of a global SAP roll-out for a pharmaceutical company.",
        ],
        tags: ["PMO set-up", "SAP global roll-out", "Pharma"],
      },
      {
        period: "11/2011 – 03/2014", company: "Ukrtransgaz", meta: "Gas transmission · state-owned",
        role: "Head of SAP Centre of Expertise / SAP Project Manager",
        bullets: [
          "Led an enterprise-wide SAP implementation across 11+ modules and organised support for 6,000+ users.",
          "Built the internal SAP Centre of Expertise with delivery governance, KPI-based control and methodology adoption.",
        ],
        tags: ["SAP ECC", "Centre of Expertise", "Award-winning project"],
      },
    ],
    earlier: "<strong>1993–2011:</strong> SAP consulting, PMO establishment and Oracle Siebel CRM programmes in banking, telecom, insurance and manufacturing.",
  },

  recognition: {
    label: "References",
    title: "What others say",
    quote: "An exceptional blend of technical expertise, business acumen, and people-centric leadership — qualities that will undoubtedly serve any organization well.",
    who: "Oleksandr Tymoshenko",
    whoRole: "Delivery Vice President, Metinvest Digital — written reference covering 2021–2024",
    awards: [
      ["2021–22", "PMOGA — one of the Top 3 PMOs in Ukraine"],
      ["2013", "SAP Quality Awards CIS — Silver, large implementation category"],
      ["2013", "SAP Forum Ukraine — best project of 2012"],
      ["2012", "SAP Forum Ukraine — best innovative methodology"],
    ],
  },

  competencies: {
    label: "Competencies",
    title: "What I bring to the table",
    groups: [
      ["Governance & portfolio", [
        "Portfolio structuring and prioritisation",
        "Run-the-Business / Change-the-Business models",
        "PMO, Delivery Office and CoE design",
        "Executive steering and KPI frameworks",
        "Dependency, risk and quality-gate control",
        "Multi-vendor governance, SOW and change control",
      ]],
      ["SAP landscape", [
        "S/4HANA (on-premise and private cloud), ECC",
        "Multi-country roll-outs and localisation",
        "SAP Activate, Cloud ALM, Solution Manager",
        "IBP, EWM / TM, HCM / Payroll, FI / CO, MM / SD / PP",
        "BW/4HANA, SAC, Predictive Analytics",
        "GxP- and SOX-regulated delivery",
      ]],
      ["Methods & tools", [
        "PMI: PfMP, PMP, PMI-ACP",
        "IPMA, Scrum, Kanban, Lean",
        "Portfolio analytics and PMIS",
        "MS Project Server, Azure DevOps, Jira",
        "Pre-sales, bids and early-phase structuring",
        "University and PMP-preparation teaching",
      ]],
    ],
    languagesLabel: "Languages",
    languages: [["English", "fluent"], ["German", "actively advancing"], ["Ukrainian", "native"], ["Russian", "native"]],
  },

  education: {
    label: "Education",
    title: "Degrees and certifications",
    items: [
      ["PfMP — Portfolio Management Professional", "PMI · No. 3883663", ""],
      ["PMP — Project Management Professional", "PMI · No. 1277814", ""],
      ["PMI-ACP — Agile Certified Practitioner", "PMI · No. 2994234", ""],
      ["SAP Certified Associate — SAP Activate Project Manager", "SAP", ""],
      ["Master's degree, Project and Programme Management", "University degree", "2006"],
      ["Master's degree, Systems Engineering (Computer Science)", "University degree", "1996"],
    ],
  },

  mandate: {
    label: "Target roles",
    title: "Where I am most useful",
    intro: "Large SAP or enterprise transformations with several programmes, partners and governance layers — and a need to bring them under one line of control.",
    roles: [
      ["SAP Programme Director", "Multi-country S/4HANA and ERP programmes with parallel workstreams and multi-vendor delivery."],
      ["Head of PMO / PMO Director", "Building or restructuring a PMO into a mechanism that actually steers the portfolio."],
      ["Enterprise Transformation Director", "End-to-end accountability for transformation roadmaps at group level."],
      ["Portfolio Governance / Transformation Office Lead", "Decision rights, prioritisation and value traceability across a portfolio."],
    ],
    terms: [
      ["Engagement", "Permanent role preferred · open to interim mandates"],
      ["Base", "Germany · valid work permit · available for travel"],
      ["Working languages", "English (fluent) · German (actively advancing)"],
    ],
  },

  contact: {
    label: "Contact",
    title: "Let's talk",
    text: "Open to permanent leadership roles in SAP and enterprise transformation, and to interim mandates where the fit is right.",
    revealBtn: "Show email address",
    linkedinBtn: "LinkedIn profile",
    facts: ["Detailed CV and references on request", "Based in Germany, available for travel"],
  },

  footer: "© 2026 Yaroslav Synko",
};

const de = {
  lang: "de",
  path: "/de/",
  meta: {
    title: "Yaroslav Synko | SAP-Transformation & Portfolio-Governance",
    description: "SAP-Transformation und Portfolio-Governance mit Sitz in Deutschland: 25+ Jahre Enterprise-IT, 18+ Jahre Leitung von SAP-S/4HANA-Programmen, Aufbau von PMO und CoE in länderübergreifenden, regulierten Umfeldern.",
    ogLocale: "de_DE",
  },
  ui: { skip: "Zum Inhalt springen", langLabel: "Sprache", impressum: "Impressum", privacy: "Datenschutz", backHome: "Zur Startseite" },
  nav: [
    ["about", "Profil"], ["model", "Ansatz"], ["experience", "Werdegang"],
    ["recognition", "Referenzen"], ["mandate", "Zielrollen"], ["contact", "Kontakt"],
  ],

  hero: {
    label: "SAP-Transformation · Portfolio-Governance",
    claim: "Komplexe Portfolios steuerbar machen.",
    thesis: "Ich bringe komplexe SAP- und Transformationsportfolios unter Kontrolle – indem ich Governance, Umsetzung, Business Readiness und Wertbeitrag über mehrere Programme und Stakeholder hinweg zusammenführe.",
    intro: "25+ Jahre Enterprise-IT, davon 18+ Jahre in der Leitung SAP-getriebener Transformationen in regulierten, länderübergreifenden Umfeldern. Mit Sitz in Deutschland.",
    ctaPrimary: "Werdegang ansehen",
    ctaSecondary: "Kontakt aufnehmen",
    photoAlt: "Porträt von Yaroslav Synko",
  },

  proof: [
    ["25+", "Jahre Enterprise-IT"],
    ["18+", "Jahre Leitung von SAP-Transformationen"],
    ["120+", "IT-Komponenten in einem Portfolio gesteuert"],
    ["40+", "Programm- und Projektmanager geführt und gecoacht"],
    ["+35 PP", "Marge in zwei Jahren bei Metinvest Digital"],
    ["Top 3", "PMO der Ukraine, PMOGA 2021/22"],
  ],

  about: {
    label: "Profil",
    title: "Wo große Transformationen die Steuerbarkeit verlieren, stelle ich sie wieder her.",
    paragraphs: [
      "Seit über zwei Jahrzehnten arbeite ich an der Schnittstelle von SAP-Programmen, Fachbereichen und Implementierungspartnern – genau dort, wo große Transformationen typischerweise aus dem Ruder laufen. Meine Aufgabe ist es, sie wieder steuerbar zu machen: mit einer Portfoliostruktur, die sich tatsächlich führen lässt, einer Governance, die zu Entscheidungen führt, und einer Umsetzung, die bis zum stabilen Go-live trägt.",
      "Ich habe PMOs und Centers of Excellence von Grund auf aufgebaut, Organisationen mit über 100 Personen direkt und über 1.000 indirekt geführt und ein Portfolio mit mehr als 120 Komponenten auch unter Kriegsbedingungen in der Ukraine auf Kurs gehalten. Heute begleite ich von Deutschland aus länderübergreifende SAP-S/4HANA-Programme.",
    ],
  },

  model: {
    label: "Ansatz",
    title: "Vom Umfeld zum Nachweis",
    intro: "Der Werdegang unten ist keine Liste einzelner Leistungen, sondern die Beweiskette hinter der Aussage oben – jede Ebene stützt die nächste.",
    items: [
      ["SAP", "Das Transformationsumfeld", "18+ Jahre in SAP-ERP- und S/4HANA-Landschaften – der technische und prozessuale Rahmen, in dem jede Governance-Entscheidung bestehen muss.", "SAP S/4HANA, ECC, Cloud ALM · länderübergreifende Rollouts"],
      ["Portfolio & PMO", "Der Steuerungsmechanismus", "PMOs und Centers of Excellence, von Grund auf aufgebaut, damit sich ein Portfolio tatsächlich steuern lässt.", "120+ IT-Komponenten gesteuert · 3 PMO-/CoE-Einheiten aufgebaut"],
      ["Programmumsetzung", "Die Umsetzungsfähigkeit", "Länderübergreifende SAP-Rollouts, Lokalisierungen und Hypercare – bis zum Go-live geführt, nicht nur geplant.", "Rollouts u. a. in der Ukraine, Polen, Italien, der Türkei, der EU, den USA und Zentralasien"],
      ["Governance", "Die Qualität der Entscheidungen", "KPI-Systeme, Steuerungsroutinen und Management-Reporting, die dem Vorstand belastbare Abwägungen statt Rauschen liefern.", "RtB-/CtB-Modell · KPI- und PMIS-Frameworks"],
      ["Mentoring", "Führungskapazität skalieren", "Führungskompetenz wächst nicht von allein. Sie entsteht durch gezieltes Coaching der Menschen, die die Programme verantworten.", "40+ PMs gecoacht · 100+ direkt, 1.000+ indirekt geführt"],
      ["Business Readiness & Cutover", "Der Nachweis, dass Veränderung ankommt", "Hier zeigt sich, ob Governance und Umsetzung tragen: Readiness, Cutover und Hypercare bis zum stabilen Betrieb.", "Mehrjährige SAP-Rollouts stabil bis Go-live und Hypercare geführt"],
    ],
  },

  experience: {
    label: "Werdegang",
    title: "Berufserfahrung",
    roles: [
      {
        period: "03/2024 – heute", company: "De7 Partner", meta: "SAP-Beratung · Interim / Beratung",
        role: "Interim Portfolio & SAP Transformation Lead",
        bullets: [
          "<strong>SAP-S/4HANA-Governance:</strong> Begleitung länderübergreifender Transformationsportfolios in der Ukraine, der Türkei, Polen und der EU mit Fokus auf stabile Governance, Lokalisierung und regulatorische Anforderungen (GxP / SOX).",
          "<strong>Interim Country Lead:</strong> Koordination der Abhängigkeiten zwischen Finance, Supply Chain, HR, Lokalisierung und Dienstleistern; Übersetzung des Programmstatus in Steuerungsentscheidungen und Readiness-Sichten.",
          "<strong>Einführung von SAP Cloud ALM:</strong> strukturierte Anforderungen, Backlog, Testdurchführung und Reporting statt verstreuter Excel-Listen – inklusive Schulung der Kunden- und Partnerteams.",
        ],
        tags: ["SAP S/4HANA", "SAP Cloud ALM", "HCM · IBP · Lokalisierung", "Regulierte Umfelder"],
      },
      {
        period: "09/2021 – 03/2024", company: "Metinvest Digital", meta: "IT-Gesellschaft eines Industriekonzerns · Vollzeit",
        role: "Head of PMO / Delivery Director",
        bullets: [
          "<strong>Enterprise-PMO:</strong> Aufbau und Leitung eines PMO für 120+ IT-Komponenten in 7 Geschäftsbereichen mit einem Team von 40+ Programm-, Projekt- und Portfoliomanagern.",
          "<strong>Portfoliomodell:</strong> Einführung der Trennung von Run-the-Business und Change-the-Business während einer M&A-Restrukturierung; Aufbau eines Portfolio-Informationssystems mit KPIs für die Geschäftsleitung.",
          "<strong>Stabilisierung in der Krise:</strong> Fortführung der Lieferfähigkeit unter Kriegsbedingungen – Teams verlagert, Governance neu aufgesetzt, Portfolio auf 30–40 wertstarke Initiativen fokussiert; Margensteigerung um 35 Prozentpunkte in zwei Jahren.",
          "<strong>SAP-Teilportfolio:</strong> mehrjährige SAP-CRM-/ERP-Rollouts in der Ukraine, Polen und Italien; Eigenentwicklungen auf Basis von SAP-Produkten und OpenText.",
        ],
        tags: ["PMO-Aufbau", "RtB / CtB", "Krisen-Governance", "PMIS"],
      },
      {
        period: "09/2016 – 08/2021", company: "Infopulse", meta: "IT-Dienstleister",
        role: "Portfolio / Delivery Manager",
        bullets: [
          "Leitung länderübergreifender SAP-S/4HANA- und ERP-Programme in der EU, den USA, der Türkei und Zentralasien – in Energie, Pharma, Fertigung, Bergbau, Handel und öffentlichem Sektor.",
          "Koordination der SAP-Produktentwicklung mit den SAP Labs in Deutschland und den USA, u. a. S/4HANA-Funktionen für Oil & Gas über sechs Release-Zyklen.",
          "Umsetzung eines SAP-Predictive-Analytics-Programms für einen Energieversorger vom Proof of Concept bis zum Produktivbetrieb, mit rund 93 % Prognosegenauigkeit auf realen Marktdaten.",
        ],
        tags: ["SAP S/4HANA", "Länderübergreifende Rollouts", "Predictive Analytics", "Angebote & Pre-Sales"],
      },
      {
        period: "03/2014 – 12/2016", company: "Ageless", meta: "Beratung",
        role: "Projekt- und Programmmanager",
        bullets: [
          "Aufbau von PMO und Portfoliomanagement für eine Unternehmensgruppe in Bergbau und Mühlenindustrie.",
          "Leitung der Länder-Streams Ukraine und Kasachstan in einem globalen SAP-Rollout für ein Pharmaunternehmen.",
        ],
        tags: ["PMO-Aufbau", "Globaler SAP-Rollout", "Pharma"],
      },
      {
        period: "11/2011 – 03/2014", company: "Ukrtransgaz", meta: "Gastransport · Staatsunternehmen",
        role: "Leiter SAP Center of Expertise / SAP-Projektleiter",
        bullets: [
          "Leitung einer unternehmensweiten SAP-Einführung über 11+ Module sowie Organisation des Supports für über 6.000 Anwender.",
          "Aufbau des internen SAP Center of Expertise mit Delivery-Governance, KPI-basierter Steuerung und einheitlicher Methodik.",
        ],
        tags: ["SAP ECC", "Center of Expertise", "Ausgezeichnetes Projekt"],
      },
    ],
    earlier: "<strong>1993–2011:</strong> SAP-Beratung, PMO-Aufbau und Oracle-Siebel-CRM-Programme in Banken, Telekommunikation, Versicherungen und Industrie.",
  },

  recognition: {
    label: "Referenzen",
    title: "Was andere sagen",
    quote: "Eine außergewöhnliche Verbindung aus technischer Expertise, unternehmerischem Verständnis und menschenorientierter Führung – Qualitäten, die jeder Organisation zugutekommen.",
    who: "Oleksandr Tymoshenko",
    whoRole: "Delivery Vice President, Metinvest Digital – schriftliche Referenz für 2021–2024 (aus dem Englischen übersetzt)",
    awards: [
      ["2021/22", "PMOGA – eines der drei besten PMOs der Ukraine"],
      ["2013", "SAP Quality Awards CIS – Silber, Kategorie Großprojekte"],
      ["2013", "SAP Forum Ukraine – bestes Projekt des Jahres 2012"],
      ["2012", "SAP Forum Ukraine – beste innovative Methodik"],
    ],
  },

  competencies: {
    label: "Kompetenzen",
    title: "Was ich mitbringe",
    groups: [
      ["Governance & Portfolio", [
        "Portfoliostrukturierung und Priorisierung",
        "Run-the-Business-/Change-the-Business-Modelle",
        "Aufbau von PMO, Delivery Office und CoE",
        "Management-Steuerung und KPI-Systeme",
        "Abhängigkeits-, Risiko- und Quality-Gate-Steuerung",
        "Multi-Vendor-Governance, SOW- und Change-Management",
      ]],
      ["SAP-Landschaft", [
        "S/4HANA (On-Premise und Private Cloud), ECC",
        "Länderübergreifende Rollouts und Lokalisierung",
        "SAP Activate, Cloud ALM, Solution Manager",
        "IBP, EWM / TM, HCM / Payroll, FI / CO, MM / SD / PP",
        "BW/4HANA, SAC, Predictive Analytics",
        "Umsetzung unter GxP- und SOX-Anforderungen",
      ]],
      ["Methoden & Werkzeuge", [
        "PMI: PfMP, PMP, PMI-ACP",
        "IPMA, Scrum, Kanban, Lean",
        "Portfolio-Analytik und PMIS",
        "MS Project Server, Azure DevOps, Jira",
        "Pre-Sales, Angebote und Strukturierung früher Phasen",
        "Lehrtätigkeit an Hochschule und in der PMP-Vorbereitung",
      ]],
    ],
    languagesLabel: "Sprachen",
    languages: [["Englisch", "verhandlungssicher"], ["Deutsch", "im aktiven Ausbau"], ["Ukrainisch", "Muttersprache"], ["Russisch", "Muttersprache"]],
  },

  education: {
    label: "Ausbildung",
    title: "Abschlüsse und Zertifizierungen",
    items: [
      ["PfMP – Portfolio Management Professional", "PMI · Nr. 3883663", ""],
      ["PMP – Project Management Professional", "PMI · Nr. 1277814", ""],
      ["PMI-ACP – Agile Certified Practitioner", "PMI · Nr. 2994234", ""],
      ["SAP Certified Associate – SAP Activate Project Manager", "SAP", ""],
      ["Master, Projekt- und Programmmanagement", "Hochschulabschluss", "2006"],
      ["Master, Systems Engineering (Informatik)", "Hochschulabschluss", "1996"],
    ],
  },

  mandate: {
    label: "Zielrollen",
    title: "Wo ich am meisten bewirke",
    intro: "Große SAP- oder Unternehmenstransformationen mit mehreren Programmen, Partnern und Governance-Ebenen – die unter eine gemeinsame Steuerung gebracht werden müssen.",
    roles: [
      ["SAP Programme Director", "Länderübergreifende S/4HANA- und ERP-Programme mit parallelen Workstreams und mehreren Dienstleistern."],
      ["Head of PMO / Leitung PMO", "Aufbau oder Neuausrichtung eines PMO zu einem Instrument, das das Portfolio tatsächlich steuert."],
      ["Enterprise Transformation Director", "Gesamtverantwortung für Transformations-Roadmaps auf Konzernebene."],
      ["Portfolio Governance / Transformation Office Lead", "Entscheidungsrechte, Priorisierung und Nachvollziehbarkeit des Wertbeitrags im Portfolio."],
    ],
    terms: [
      ["Anstellung", "Festanstellung bevorzugt · Interim-Mandate möglich"],
      ["Standort", "Deutschland · Arbeitserlaubnis vorhanden · reisebereit"],
      ["Arbeitssprachen", "Englisch (verhandlungssicher) · Deutsch (im aktiven Ausbau)"],
    ],
  },

  contact: {
    label: "Kontakt",
    title: "Sprechen wir",
    text: "Offen für Festanstellungen in der Leitung von SAP- und Unternehmenstransformationen – und für Interim-Mandate, wenn die Aufgabe passt.",
    revealBtn: "E-Mail-Adresse anzeigen",
    linkedinBtn: "LinkedIn-Profil",
    facts: ["Ausführlicher Lebenslauf und Referenzen auf Anfrage", "Sitz in Deutschland, reisebereit"],
  },

  footer: "© 2026 Yaroslav Synko",
};

module.exports = { shared, en, de };

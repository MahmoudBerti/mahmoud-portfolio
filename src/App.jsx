import React, { useState } from "react";
import "./style.css";

const siteLinks = {
  email: "mailto:mahmoudalhadji77@gmail.com",
  linkedin: "https://ca.linkedin.com/in/mahmoud-alhadji-b8a242169",
  github: "https://github.com/MahmoudBerti",
  cv: "/CV-Mahmoud-Alhadji.pdf"
};

const content = {
  en: {
    navProject: "Project",
    navExperience: "Experience",
    navEducation: "Education",
    navSkills: "Skills",
    navContact: "Contact",
    subtitle: "Data • AI • NLP • Web Development • Low-Resource Languages",
    heroLabel: "AI & Data Portfolio",
    heroTitle: "Kurdish NLP Corpus & Language Data Platform",
    heroText:
      "An end-to-end data and AI project for building searchable, structured, and NLP-ready resources for an underrepresented language.",
    viewProject: "View Project",
    downloadCv: "Download CV",
    corpusEngineering: "Corpus Engineering",
    corpusText: "Collection, cleaning, metadata, indexing",
    searchInfrastructure: "Search Infrastructure",
    searchText: "Elasticsearch / full-text search / autocomplete",
    aiReady: "AI/NLP Ready",
    aiReadyText: "Tokenization, lexical data, future speech AI",
    webProjects: "Web Projects Delivered",
    mainProject: "Main Project",
    mainProjectText:
      "This project demonstrates data engineering, software development, search infrastructure, and applied AI skills through a real-world low-resource language challenge.",
    problem: "Problem",
    problemText:
      "Kurdish language resources are fragmented, under-digitized, and difficult to use for modern NLP and AI applications.",
    solution: "Solution",
    solutionText:
      "A structured corpus platform with data pipelines, database storage, search tools, APIs, and a user-friendly web interface.",
    future: "Future Direction",
    futureText:
      "Extension toward speech recognition, voice dataset collection, text-to-speech, and Kurdish AI assistants.",
    architecture: "Technical Architecture",
    experience: "Current Experience",
    experienceTitle: "French Language Instructor – Since 2020",
    experienceText:
      "Cégep de l'Outaouais in partnership with Quebec Ministry of Immigration, Francisation and Integration. Teaching French language, communication skills, and newcomer integration programs.",
    education: "Education & Credentials",
    skills: "Skills Demonstrated",
    dataEngineering: "Data Engineering",
    aiNlp: "AI / NLP",
    softwareDev: "Software Development",
    additionalProjects: "Additional Portfolio Projects",
    dashboardTitle: "Canada Job Market Dashboard",
    dashboardText:
      "Power BI dashboard analyzing job postings, skills demand, salaries, and regional opportunities.",
    resumeTitle: "AI Resume Matcher",
    resumeText:
      "Python and Streamlit tool that compares a CV with job descriptions and returns a matching score.",
    pipelineTitle: "Big Data Pipeline",
    pipelineText:
      "Pipeline for ingesting, cleaning, storing, and analyzing large job market or language datasets.",
    contactTitle: "Open to Data, AI, and Technology Roles",
    contactText:
      "Interested in Data Analyst, Business Analyst, BI Analyst, Application Support, Junior Data Engineer, and AI/NLP-related opportunities in Ottawa, Montreal, or Remote Canada.",
    architectureItems: [
      "Data Collection",
      "Cleaning & Normalization",
      "SQL Database",
      "Search Index",
      "REST API",
      "React Interface",
      "Analytics Dashboard",
      "NLP Extensions"
    ],
    dataItems: ["Python", "SQL", "ETL", "Data Cleaning", "Metadata Design"],
    aiItems: [
      "Corpus Creation",
      "Tokenization",
      "Text Processing",
      "Low-Resource NLP",
      "Speech AI Roadmap"
    ],
    devItems: [
      "React",
      "Node/FastAPI",
      "REST APIs",
      "Docker",
      "Elasticsearch",
      "iOS Application Development",
      "Android Application Development"
    ],
    webProjectsList: [
      {
        icon: "✂️",
        title: "JTMZ Tailoring Website",
        text: "Specialist clothing alteration business website in Gatineau with local service branding and lead generation.",
        url: "https://jtmz.ca"
      },
      {
        icon: "🏗️",
        title: "Maro Construction Website",
        text: "Construction company website offering general construction, drywall, flooring, stippling and painting services.",
        url: "https://www.maroconstruction.ca"
      },
      {
        icon: "🌍",
        title: "OKCA Kurdish Community Website",
        text: "Cultural, educational and social initiative promoting Kurdish culture in Canada and newcomer integration.",
        url: "https://okca-kurdish.com"
      },
      {
        icon: "💈",
        title: "Rez Barbier Website",
        text: "Family-owned barber brand built by certified professionals with strong identity and modern booking presence.",
        url: "https://rezbarbier.ca"
      },
      {
        icon: "🏠",
        title: "Mahabad Construction Website",
        text: "Locally owned construction company offering project management, drywall, flooring, painting and renovations.",
        url: "https://mahabadconstruction.ca"
      },
      {
        icon: "🛡️",
        title: "Mandani Protection Website",
        text: "Security solutions company website serving Ottawa with professional guard and protection services.",
        url: "https://mandaniprotection.ca"
      },
      {
        icon: "🧹",
        title: "Goldie Property Services Website",
        text: "Professional property services website specializing in moving, cleaning, and painting with strong trust-focused branding.",
        url: "https://goldieservices.ca"
      },
      {
        icon: "🚰",
        title: "Ottawa Home Refresh LTD Website",
        text: "Plumbing and home renovation company website for residential and commercial services in Ottawa, Ontario.",
        url: "https://ottawahomerefreshltd.com"
      },
      {
        icon: "📚",
        title: "KurdiLex Language Platform",
        text: "Comprehensive Kurdish Kurmanji digital platform combining a scientific dictionary, living corpus, and neologism observatory.",
        url: "https://kurdilex.com"
      }
    ],
    educationList: [
      {
        icon: "🎓",
        title: "Bachelor of Business Administration (Certificate Pathway) – 2025",
        text: "Université du Québec en Outaouais (UQO), Gatineau"
      },
      {
        icon: "📘",
        title: "Certificate in Administration – 2025",
        text: "Université du Québec en Outaouais (UQO), Gatineau"
      },
      {
        icon: "💻",
        title: "Certificate in Information Technology – 2019",
        text: "Université du Québec en Outaouais, Gatineau"
      },
      {
        icon: "🖥️",
        title: "Certificate in Management Information Systems – 2019",
        text: "Université du Québec en Outaouais, Gatineau"
      },
      {
        icon: "📱",
        title: "AEC in Mobile Application Development – 2025",
        text: "Cégep Gérald-Godin"
      },
      {
        icon: "📊",
        title: "AEC in Big Data – 2026",
        text: "Cégep Bois-de-Boulogne"
      },
      {
        icon: "🇫🇷",
        title: "Master 1 in French as a Foreign Language",
        text: "University of Burgundy, France"
      },
      {
        icon: "🇫🇷",
        title: "Master 2 in French as a Foreign Language",
        text: "University of Montpellier, France"
      },
      {
        icon: "📚",
        title: "Bachelor in French Language and Literature",
        text: "University Degree"
      },
      {
        icon: "🇬🇧",
        title: "Short Undergraduate Program in Functional English",
        text: "University Program"
      }
    ]
  },
  fr: {
    navProject: "Projet",
    navExperience: "Expérience",
    navEducation: "Formation",
    navSkills: "Compétences",
    navContact: "Contact",
    subtitle: "Données • IA • TAL • Développement Web • Langues peu dotées",
    heroLabel: "Portfolio IA & Données",
    heroTitle: "Plateforme de corpus kurde et TAL",
    heroText:
      "Un projet complet de données et d’intelligence artificielle pour créer des ressources consultables, structurées et prêtes pour le TAL d’une langue peu dotée.",
    viewProject: "Voir le projet",
    downloadCv: "Télécharger le CV",
    corpusEngineering: "Ingénierie de corpus",
    corpusText: "Collecte, nettoyage, métadonnées, indexation",
    searchInfrastructure: "Infrastructure de recherche",
    searchText: "Elasticsearch / recherche plein texte / autocomplétion",
    aiReady: "Prêt pour IA/TAL",
    aiReadyText: "Tokenisation, données lexicales, future IA vocale",
    webProjects: "Projets web réalisés",
    mainProject: "Projet principal",
    mainProjectText:
      "Ce projet démontre des compétences en ingénierie de données, développement logiciel, infrastructure de recherche et IA appliquée à une langue peu dotée.",
    problem: "Problème",
    problemText:
      "Les ressources kurdes sont fragmentées, peu numérisées et difficiles à utiliser pour les applications modernes de TAL et d’IA.",
    solution: "Solution",
    solutionText:
      "Une plateforme de corpus structurée avec pipelines de données, base de données, outils de recherche, API et interface web conviviale.",
    future: "Orientation future",
    futureText:
      "Extension vers la reconnaissance vocale, la collecte de données vocales, la synthèse vocale et les assistants IA kurdes.",
    architecture: "Architecture technique",
    experience: "Expérience actuelle",
    experienceTitle: "Professeur de français – Depuis 2020",
    experienceText:
      "Cégep de l'Outaouais en partenariat avec le ministère de l'Immigration, de la Francisation et de l'Intégration du Québec. Enseignement du français, communication et programmes d'intégration des nouveaux arrivants.",
    education: "Formation et Diplômes",
    skills: "Compétences démontrées",
    dataEngineering: "Ingénierie de données",
    aiNlp: "IA / TAL",
    softwareDev: "Développement logiciel",
    additionalProjects: "Autres projets du portfolio",
    dashboardTitle: "Tableau de bord du marché de l’emploi au Canada",
    dashboardText:
      "Tableau Power BI analysant les offres d’emploi, les compétences demandées, les salaires et les opportunités régionales.",
    resumeTitle: "Comparateur IA de CV",
    resumeText:
      "Outil Python et Streamlit qui compare un CV avec une offre d’emploi et retourne un score de compatibilité.",
    pipelineTitle: "Pipeline Big Data",
    pipelineText:
      "Pipeline pour importer, nettoyer, stocker et analyser de grands ensembles de données d’emploi ou de langue.",
    contactTitle: "Ouvert aux postes Data, IA et Technologie",
    contactText:
      "Intéressé par des postes Data Analyst, Business Analyst, BI Analyst, Application Support, Junior Data Engineer et IA/TAL à Ottawa, Montréal ou en télétravail au Canada.",
    architectureItems: [
      "Collecte de données",
      "Nettoyage et normalisation",
      "Base SQL",
      "Index de recherche",
      "API REST",
      "Interface React",
      "Tableau analytique",
      "Extensions TAL"
    ],
    dataItems: ["Python", "SQL", "ETL", "Nettoyage de données", "Conception des métadonnées"],
    aiItems: [
      "Création de corpus",
      "Tokenisation",
      "Traitement de texte",
      "TAL faible ressource",
      "Feuille de route IA vocale"
    ],
    devItems: [
      "React",
      "Node/FastAPI",
      "API REST",
      "Docker",
      "Elasticsearch",
      "Développement d’applications iOS",
      "Développement d’applications Android"
    ],
    webProjectsList: [
      {
        icon: "✂️",
        title: "Site web JTMZ Retouche",
        text: "Site web pour spécialiste de retouche de vêtements à Gatineau avec image locale et génération de clients.",
        url: "https://jtmz.ca"
      },
      {
        icon: "🏗️",
        title: "Site web Maro Construction",
        text: "Site web d’entreprise offrant construction générale, gypse, planchers, crépi et peinture.",
        url: "https://www.maroconstruction.ca"
      },
      {
        icon: "🌍",
        title: "Site communautaire kurde OKCA",
        text: "Initiative culturelle, éducative et sociale valorisant la culture kurde au Canada et l’intégration des nouveaux arrivants.",
        url: "https://okca-kurdish.com"
      },
      {
        icon: "💈",
        title: "Site web Rêz Barbier",
        text: "Marque familiale de barbier fondée par des frères certifiés avec identité forte et présence moderne.",
        url: "https://rezbarbier.ca"
      },
      {
        icon: "🏠",
        title: "Site web Mahabad Construction",
        text: "Entreprise locale offrant gestion de projets, gypse, planchers, peinture et rénovations.",
        url: "https://mahabadconstruction.ca"
      },
      {
        icon: "🛡️",
        title: "Site web Mandani Protection",
        text: "Site web de solutions de sécurité à Ottawa avec services professionnels de gardiennage et protection.",
        url: "https://mandaniprotection.ca"
      },
      {
        icon: "🧹",
        title: "Site web Goldie Property Services",
        text: "Site web de services immobiliers spécialisés en déménagement, nettoyage et peinture avec image de marque professionnelle.",
        url: "https://goldieservices.ca"
      },
      {
        icon: "🚰",
        title: "Site web Ottawa Home Refresh LTD",
        text: "Site web d’entreprise de plomberie et rénovation résidentielle et commerciale à Ottawa, Ontario.",
        url: "https://ottawahomerefreshltd.com"
      },
      {
        icon: "📚",
        title: "Plateforme linguistique KurdiLex",
        text: "Plateforme numérique kurde kurmanji réunissant dictionnaire scientifique, corpus vivant et observatoire des néologismes.",
        url: "https://kurdilex.com"
      }
    ],
    educationList: [
      {
        icon: "🎓",
        title: "Baccalauréat en administration des affaires (cumul de certificats) – 2025",
        text: "Université du Québec en Outaouais (UQO), Gatineau"
      },
      {
        icon: "📘",
        title: "Certificat en administration – 2025",
        text: "Université du Québec en Outaouais (UQO), Gatineau"
      },
      {
        icon: "💻",
        title: "Certificat en technologie de l'information – 2019",
        text: "Université du Québec en Outaouais, Gatineau"
      },
      {
        icon: "🖥️",
        title: "Certificat en informatique de gestion – 2019",
        text: "Université du Québec en Outaouais, Gatineau"
      },
      {
        icon: "📱",
        title: "AEC en développement d’application mobile – 2025",
        text: "Cégep Gérald-Godin"
      },
      {
        icon: "📊",
        title: "AEC en Big Data – 2026",
        text: "Cégep Bois-de-Boulogne"
      },
      {
        icon: "🇫🇷",
        title: "Master 1 en français langue étrangère",
        text: "Université de Bourgogne, France"
      },
      {
        icon: "🇫🇷",
        title: "Master 2 en français langue étrangère",
        text: "Université de Montpellier, France"
      },
      {
        icon: "📚",
        title: "Baccalauréat en langue et littérature française",
        text: "Diplôme universitaire"
      },
      {
        icon: "🇬🇧",
        title: "Programme court de 1er cycle en anglais fonctionnel",
        text: "Programme universitaire"
      }
    ]
  }
};

export default function App() {
  const [lang, setLang] = useState("en");
  const t = content[lang];

  return (
    <div className="site">
      <header className="header">
        <div className="container header-inner">
          <div>
            <h1>Mahmoud Alhadji</h1>
            <p>{t.subtitle}</p>
          </div>

          <div className="header-actions">
            <nav>
              <a href="#project">{t.navProject}</a>
              <a href="#experience">{t.navExperience}</a>
              <a href="#education">{t.navEducation}</a>
              <a href="#skills">{t.navSkills}</a>
              <a href="#contact">{t.navContact}</a>
            </nav>
            <button className="lang-btn" onClick={() => setLang(lang === "en" ? "fr" : "en")}>
              {lang === "en" ? "FR" : "EN"}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="section hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">{t.heroLabel}</p>
              <h2>{t.heroTitle}</h2>
              <p className="hero-text">{t.heroText}</p>
              <div className="button-row">
                <a href="https://kurdilex.com" target="_blank" rel="noreferrer" className="primary-btn">
                  {t.viewProject}
                </a>
                <a href={siteLinks.cv} download="CV-Mahmoud-Alhadji.pdf" className="outline-btn">
                  {t.downloadCv}
                </a>
              </div>
              <p className="direct-link">
                {lang === "en" ? "Direct link:" : "Lien direct :"}{" "}
                <a href="https://kurdilex.com" target="_blank" rel="noreferrer">
                  https://kurdilex.com
                </a>
              </p>
            </div>

            <Card>
              <InfoRow icon="🗄️" title={t.corpusEngineering} text={t.corpusText} />
              <InfoRow icon="🔎" title={t.searchInfrastructure} text={t.searchText} />
              <InfoRow icon="🧠" title={t.aiReady} text={t.aiReadyText} />
            </Card>
          </div>
        </section>

        <section id="project" className="section muted">
          <div className="container">
            <h2 className="section-title">{t.webProjects}</h2>
            <div className="card-grid three">
              {t.webProjectsList.map((project) => (
                <ProjectLinkCard key={project.title} {...project} />
              ))}
            </div>
          </div>

          <div className="container main-project">
            <h2 className="section-title">{t.mainProject}</h2>
            <p className="section-text">{t.mainProjectText}</p>
            <div className="card-grid three">
              <ProjectCard icon="🌐" title={t.problem} text={t.problemText} />
              <ProjectCard icon="🖥️" title={t.solution} text={t.solutionText} />
              <ProjectCard icon="🎙️" title={t.future} text={t.futureText} />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="section-title">{t.architecture}</h2>
            <div className="architecture-grid">
              {t.architectureItems.map((item) => (
                <div className="pill" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section muted">
          <div className="container">
            <h2 className="section-title">{t.experience}</h2>
            <ProjectCard icon="👨‍🏫" title={t.experienceTitle} text={t.experienceText} />
          </div>
        </section>

        <section id="education" className="section">
          <div className="container">
            <h2 className="section-title">{t.education}</h2>
            <div className="card-grid two">
              {t.educationList.map((degree) => (
                <ProjectCard key={degree.title} {...degree} />
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section muted">
          <div className="container">
            <h2 className="section-title">{t.skills}</h2>
            <div className="card-grid three">
              <Skill title={t.dataEngineering} items={t.dataItems} />
              <Skill title={t.aiNlp} items={t.aiItems} />
              <Skill title={t.softwareDev} items={t.devItems} />
            </div>
          </div>
        </section>

        <section id="portfolio" className="section">
          <div className="container">
            <h2 className="section-title">{t.additionalProjects}</h2>
            <div className="card-grid three">
              <ProjectCard icon="📊" title={t.dashboardTitle} text={t.dashboardText} />
              <ProjectCard icon="🧠" title={t.resumeTitle} text={t.resumeText} />
              <ProjectCard icon="🗄️" title={t.pipelineTitle} text={t.pipelineText} />
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="container narrow">
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="button-row center">
              <a className="primary-btn" href={siteLinks.email}>✉️ Email</a>
              <a className="outline-btn" href={siteLinks.linkedin} target="_blank" rel="noreferrer">💼 LinkedIn</a>
              <a className="outline-btn" href={siteLinks.github} target="_blank" rel="noreferrer">💻 GitHub</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Card({ children }) {
  return <div className="card large-card">{children}</div>;
}

function InfoRow({ icon, title, text }) {
  return (
    <div className="info-row">
      <span className="icon">{icon}</span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

function ProjectLinkCard({ icon, title, text, url }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className="project-link-card">
      <ProjectCard icon={icon} title={title} text={text} />
    </a>
  );
}

function ProjectCard({ icon, title, text }) {
  return (
    <div className="card project-card">
      <span className="icon">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Skill({ title, items }) {
  return (
    <div className="card project-card">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}

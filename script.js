document.getElementById('year').textContent = new Date().getFullYear();

const translations = {
  es: {
    page_title: 'Mariano Brizuela · Desarrollo de Software & IA',
    meta_desc: 'Mariano Brizuela: desarrollo web, apps móviles, sistemas a medida e integración de asistentes y modelos de IA para empresas, emprendimientos e instituciones.',
    nav_services: 'Servicios',
    nav_projects: 'Proyectos',
    nav_about: 'Sobre mí',
    nav_contact: 'Contacto',
    hero_eyebrow: 'Ingeniería Informática (UBA) · Buenos Aires, Argentina',
    hero_lead: 'Desarrollo plataformas web, aplicaciones móviles y sistemas a medida — incluyendo asistentes inteligentes y modelos predictivos integrados a tu operación, desde la arquitectura hasta producción.',
    cta_contact: 'Contame tu proyecto',
    cta_projects: 'Ver proyectos',
    srv_heading: 'Qué construyo',
    srv1_title: 'Aplicaciones web y portales',
    srv1_desc: 'Sitios y plataformas rápidas, seguras y responsive, con paneles de administración, gestión de contenido y control de roles.',
    srv2_title: 'Apps móviles y sistemas de gestión',
    srv2_desc: 'Aplicaciones Android y PWA, APIs REST, cobros online, credenciales o entradas con QR y flujos operativos a medida.',
    srv3_title: 'Integración de IA y datos',
    srv3_desc: 'Asistentes conectados a tu documentación (RAG), modelos predictivos y análisis de datos integrados en tus sistemas, con controles de precisión y privacidad.',
    srv4_title: 'Arquitectura, despliegue y soporte',
    srv4_desc: 'Diseño de bases de datos, puesta en producción en la nube y acompañamiento continuo para que el sistema evolucione sin frenarse.',
    proj_heading: 'Proyectos',
    proj_lead: 'Plataformas y sistemas reales desplegados en producción: herramientas médicas, asistentes con IA, portales de contenido y aplicaciones de gestión.',
    view_demo: 'Ver demo ↗',
    diag_badge: 'Destacado · Proyecto final de carrera · FIUBA',
    diag_desc: 'Proyecto final de carrera en equipo (FIUBA) desarrollado en colaboración con el Laboratorio de Bioinformática de la UBA: plataforma web gratuita y en español que ordena genes candidatos a partir de los síntomas de un paciente, buscando acortar el diagnóstico de enfermedades poco frecuentes. <strong>Mi aporte:</strong> responsable del mecanismo de repreguntas (diseño e implementación principal del selector por ganancia de información y redacción controlada con LLM + guardrails en servidor).',
    diag_team: 'Junto a: Mateo Alvarez, Gonzalo Bustamante y Lucía Lourengo Caridade · Dir. Ing. Damián Martinelli',
    diag_tag_info: 'Teoría de la información',
    salvar_badge: 'Ganador Social & Finalista · FIUBATON 2026',
    salvar_desc: 'Arquitectura de microservicios para detección temprana de riesgo en niños y adolescentes: procesa datos fragmentados en tiempo real y emite alertas explicables para trabajadores sociales, resguardando la identidad mediante tokenización y auditoría. En evolución hacia un enfoque integral de prevención infantil (protección, nutrición, salud y educación). <strong>Mi aporte:</strong> desarrollo técnico completo (core en Spring Boot, servicios de ML/NLP en FastAPI y frontend), a partir de la propuesta e investigación del equipo.',
    salvar_team: 'Junto a: Sofía Montes de Oca, Valentina Pace, Lourdes Figueroa y Zoe Pocai',
    agro_badge: 'En evolución · Pilotos abiertos',
    agro_desc: 'Asistente y capa de seguridad para consultas agrícolas en Latinoamérica (nacido en el Hackathon Global South AI Safety 2026). Evalúa consultas rurales de alto riesgo, recupera evidencia verificable (RAG sobre documentos técnicos), pregunta cuando falta contexto y se abstiene si no puede justificar una recomendación segura. En mejora continua y abierta a productores y organizaciones interesadas en probarla o adaptarla.',
    agro_cta: 'Consultar piloto →',
    balon_badge: 'Freelance · Cliente real',
    balon_desc: 'Sitio público de noticias de básquet (Liga Argentina, Básquet Nacional e Internacional) y panel de administración con roles (admin/editor), gestión de categorías, buscador, subida de archivos a storage S3 y recuperación de contraseña.',
    villa_badge: 'Lista para adaptar · Web & Mobile',
    villa_desc: 'Base de aplicación web (PWA) y móvil (Android) para clubes deportivos: plantel, noticias, gestión de socios, autenticación JWT, códigos QR y API REST documentada con OpenAPI. Prototipada inicialmente para un club de básquet y lista para adaptarse a la identidad y procesos de otras instituciones.',
    villa_cta: 'Adaptarla a tu institución →',
    about_heading: 'Sobre mí',
    about_p: 'Soy desarrollador de software, formado en Ingeniería Informática en la UBA. Trabajo de forma directa con empresas, emprendimientos, profesionales e instituciones — sin intermediarios, acompañando todo el proceso desde la idea y el diseño hasta el sistema funcionando en producción.',
    contact_heading: 'Contacto',
    contact_p: '¿Tenés una idea o necesitás desarrollar una plataforma a medida? Escribime y lo charlamos.'
  },
  en: {
    page_title: 'Mariano Brizuela · Software Engineering & AI',
    meta_desc: 'Mariano Brizuela: web platforms, mobile apps, custom software systems, and AI/data integration for businesses, startups, and organizations.',
    nav_services: 'Services',
    nav_projects: 'Projects',
    nav_about: 'About',
    nav_contact: 'Contact',
    hero_eyebrow: 'Computer Engineering (UBA) · Buenos Aires, Argentina',
    hero_lead: 'I build web platforms, mobile apps, and custom software systems — including smart assistants and predictive models integrated into your operations, from architecture to production.',
    cta_contact: 'Tell me about your project',
    cta_projects: 'View projects',
    srv_heading: 'What I build',
    srv1_title: 'Web applications & portals',
    srv1_desc: 'Fast, secure, responsive websites and platforms with admin dashboards, content management, and role-based access control.',
    srv2_title: 'Mobile apps & management systems',
    srv2_desc: 'Android & PWA apps, REST APIs, online payments, QR credentials or ticketing, and tailored operational workflows.',
    srv3_title: 'AI & data integration',
    srv3_desc: 'Assistants connected to your own documentation (RAG), predictive models, and data analysis integrated into your systems with privacy and accuracy guardrails.',
    srv4_title: 'Architecture, deployment & support',
    srv4_desc: 'Database design, cloud deployment, and ongoing support so your platform runs reliably and scales cleanly.',
    proj_heading: 'Projects',
    proj_lead: 'Real platforms and systems deployed in production: medical tools, AI assistants, content portals, and management apps.',
    view_demo: 'Live demo ↗',
    diag_badge: 'Featured · Engineering Thesis Project · UBA',
    diag_desc: 'Team engineering thesis project (FIUBA) built in collaboration with the University of Buenos Aires Bioinformatics Lab: a free Spanish-language web platform that ranks candidate genes from a patient\'s symptoms to help shorten rare genetic disease diagnosis. <strong>My contribution:</strong> led the follow-up questioning engine (primary design and implementation of the information-gain symptom selector and LLM phrasing under server-validated guardrails).',
    diag_team: 'With: Mateo Alvarez, Gonzalo Bustamante & Lucía Lourengo Caridade · Advisor: Eng. Damián Martinelli',
    diag_tag_info: 'Information Theory',
    salvar_badge: 'Social Track Winner & Finalist · FIUBATON 2026',
    salvar_desc: 'Microservices architecture for early risk detection in children and adolescents: processes fragmented records in real time and surfaces explainable alerts for social workers while protecting identity via tokenization and auditing. Currently evolving toward comprehensive childhood vulnerability prevention (protection, nutrition, health, and education). <strong>My contribution:</strong> full technical implementation (Spring Boot core, FastAPI ML/NLP services, and frontend) based on the team\'s concept and research.',
    salvar_team: 'With: Sofía Montes de Oca, Valentina Pace, Lourdes Figueroa & Zoe Pocai',
    agro_badge: 'In active development · Open for pilots',
    agro_desc: 'Safety layer and assistant for agricultural queries in Latin America (born at the Global South AI Safety Hackathon 2026). Evaluates high-risk rural queries, retrieves verifiable evidence (RAG over technical documents), asks follow-up questions when context is missing, and abstains when a safe recommendation cannot be justified. Actively evolving and open to producers and organizations interested in piloting or customizing it.',
    agro_cta: 'Inquire about a pilot →',
    balon_badge: 'Freelance · Live Client',
    balon_desc: 'Public basketball news portal (Liga Argentina, National & International) and admin dashboard with role-based access (admin/editor), category management, search, S3 file uploads, and password recovery.',
    villa_badge: 'Ready to adapt · Web & Mobile',
    villa_desc: 'Web (PWA) and mobile (Android) app foundation for sports clubs: roster, news, member management, JWT auth, QR codes, and an OpenAPI-documented REST API. Initially prototyped for a basketball club and ready to be customized to other institutions\' branding and workflows.',
    villa_cta: 'Adapt for your club →',
    about_heading: 'About me',
    about_p: 'I am a software developer trained in Computer Engineering at the University of Buenos Aires (UBA). I work directly with businesses, startups, professionals, and institutions — no middlemen, handling the entire process from concept and architecture to production deployment.',
    contact_heading: 'Contact',
    contact_p: 'Have an idea in mind or need a custom platform built? Reach out and let\'s talk.'
  }
};

function setLanguage(lang, persist = true) {
  const dict = translations[lang] || translations.es;
  document.documentElement.lang = lang;
  document.title = dict.page_title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.meta_desc);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
  });
  if (persist) {
    try { localStorage.setItem('portfolio_lang', lang); } catch (_) {}
  }
}

document.querySelectorAll('.lang-switch button').forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
});

const urlLang = new URLSearchParams(window.location.search).get('lang');
let savedLang = null;
try { savedLang = localStorage.getItem('portfolio_lang'); } catch (_) {}
const initialLang = (urlLang === 'en' || urlLang === 'es')
  ? urlLang
  : (savedLang === 'en' || savedLang === 'es')
    ? savedLang
    : 'es';

if (initialLang !== 'es') {
  setLanguage(initialLang, false);
}

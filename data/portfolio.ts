export const site = {
  name: "Greimer Pérez — Full-Stack Developer",
  url: "https://greimer29.github.io/me-portfolio/",
  description:
    "Portafolio de Greimer Pérez, desarrollador full-stack de sistemas POS, ERP y gestión empresarial con TypeScript, React, Node.js y AdonisJS.",
  ogDescription:
    "Sistemas reales en producción: POS, ERP, APIs, aplicaciones web y móviles, bots y automatización.",
  locale: "es_VE",
};

export const profile = {
  name: "Greimer Pérez",
  initials: "GP",
  role: "Full-Stack Developer",
  roleDetail: "Software Solutions",
  availability: "Disponible para trabajo remoto",
  location: "San Félix, Estado Bolívar, Venezuela",
  locationShort: "San Félix, Venezuela",
  workMode: "Trabajo remoto",
  educationShort: "Técnico Superior en Informática",
  email: "abelgrei.1410@gmail.com",
  githubUsername: "Greimer29",
  githubUrl: "https://github.com/Greimer29",
  cvPath: "cv-greimer-perez.pdf",
  summary:
    "Desarrollador full-stack con experiencia construyendo aplicaciones web y móviles, APIs, bots y automatización de procesos. Desarrollo y mantengo sistemas en producción para operaciones reales: punto de venta, inventario, seguimiento de entregas, control de caja, flujo de compras y reportes.",
  specialty:
    "Me especializo en sistemas de gestión empresarial: POS, ERP, inventario, compras, caja, trazabilidad operativa, asistencia y permisos.",
};

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Educación", href: "#educacion" },
  { label: "Contacto", href: "#contacto", cta: true },
];

export const heroFacts = [
  { value: "Desde 2020", label: "experiencia profesional" },
  { value: "6", label: "proyectos destacados" },
  { value: "3", label: "plataformas: web, Android y escritorio" },
];

export const architecture = {
  title: "Arquitectura tipo · ilustrativo",
  clients: [
    { title: "Web", detail: "React / Vue" },
    { title: "Android", detail: "Capacitor" },
    { title: "Escritorio", detail: "Electron" },
  ],
  api: {
    title: "API REST · AdonisJS",
    detail: "TypeScript · autenticación · validación",
  },
  database: {
    title: "MySQL",
    detail: "datos relacionales",
  },
  integrations: {
    title: "Bots",
    detail: "registro y avisos",
  },
  deployment: "Docker → Railway",
};

export type ProjectCategory = "multiplataforma" | "integracion" | "web-movil";

export type ProjectVisualItem = {
  title: string;
  detail: string;
  hot?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: string;
  role: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  note?: string;
  visual: "modules" | "flow" | "architecture";
  visualTitle: string;
  visualItems: ProjectVisualItem[];
  links: { label: string; href: string }[];
};

export const projectFilters: {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
  { id: "all", label: "Todos" },
  { id: "multiplataforma", label: "Multiplataforma" },
  { id: "integracion", label: "Integración y bots" },
  { id: "web-movil", label: "Web y móvil" },
];

export const projects: Project[] = [
  {
    slug: "nega-pos",
    name: "Nega POS — Punto de venta y gestión comercial",
    category: "multiplataforma",
    categoryLabel: "Caso de estudio privado · Trabajo en equipo",
    status: "En desarrollo y uso operativo",
    role: "Desarrollador full-stack en equipo",
    problem:
      "Un negocio necesita operar ventas, inventario, compras, clientes, caja y finanzas sin repartir la información entre herramientas desconectadas.",
    solution:
      "Sistema multiplataforma en un monorepo TypeScript: API AdonisJS/MySQL, web React/Vite, escritorio Electron y Android, con módulos conectados para la operación diaria.",
    highlights: [
      "Ventas",
      "Inventario",
      "Compras",
      "Clientes y proveedores",
      "Caja",
      "Reportes financieros",
    ],
    stack: ["TypeScript", "AdonisJS", "MySQL", "React", "Vite", "Electron", "Android"],
    note: "Proyecto privado desarrollado en equipo; se presenta como caso de estudio, sin enlace al repositorio ni datos de clientes.",
    visual: "modules",
    visualTitle: "Módulos del sistema · Ilustrativo",
    visualItems: [
      { title: "Ventas", detail: "Punto de venta", hot: true },
      { title: "Inventario", detail: "Existencias" },
      { title: "Compras", detail: "Proveedores" },
      { title: "Clientes", detail: "Cuentas y crédito" },
      { title: "Caja", detail: "Turnos y cierres" },
      { title: "Reportes", detail: "Finanzas" },
    ],
    links: [],
  },
  {
    slug: "hebra",
    name: "Hebra — Gestión para taller textil",
    category: "multiplataforma",
    categoryLabel: "Gestión para taller textil",
    status: "Sistema multiplataforma",
    role: "Desarrollador full-stack",
    problem:
      "Un taller de confección necesita controlar pedidos, materiales, compras y máquinas sin perder el hilo entre cliente, producción y entrega.",
    solution:
      "Sistema de gestión con API, web, escritorio y Android desde un monorepo pnpm, pensado para el día a día del taller.",
    highlights: ["Clientes", "Pedidos", "Inventario", "Compras", "Máquinas"],
    stack: ["TypeScript", "pnpm monorepo", "AdonisJS", "MySQL", "React", "Vite", "Electron", "Android"],
    note: "El enlace al repositorio se agrega después de pulir README, descripción, topics y capturas.",
    visual: "flow",
    visualTitle: "Flujo de un pedido · Ilustrativo",
    visualItems: [
      { title: "Cliente", detail: "Solicitud" },
      { title: "Pedido", detail: "Registro", hot: true },
      { title: "Producción", detail: "Taller" },
      { title: "Entrega", detail: "Cierre" },
      { title: "Inventario", detail: "Telas e insumos" },
      { title: "Máquinas", detail: "Control del taller" },
    ],
    links: [],
  },
  {
    slug: "automatizacion-control-operativo",
    name: "Automatización y control operativo",
    category: "integracion",
    categoryLabel: "Operación propia · En producción",
    status: "En producción",
    role: "Desarrollador y administrador de sistemas",
    problem:
      "El registro manual y los avisos dispersos hacen lenta la operación diaria y dificultan controlar caja, cuentas y reportes.",
    solution:
      "Bots de Telegram y WhatsApp conectados a Google Apps Script y hojas de cálculo para automatizar registro y notificaciones, con control de caja, estados de cuenta y reportes en Power BI sobre SQL Server.",
    highlights: [
      "Bots de registro",
      "Notificaciones",
      "Control de caja",
      "Estados de cuenta",
      "Reportes",
    ],
    stack: [
      "Google Apps Script",
      "Telegram",
      "WhatsApp",
      "Google Sheets",
      "SQL Server",
      "Power BI",
      "Excel / VBA",
    ],
    note: "Sistemas en uso real; las ilustraciones no exponen datos de la operación ni de clientes.",
    visual: "flow",
    visualTitle: "Flujo de automatización · Ilustrativo",
    visualItems: [
      { title: "Bot", detail: "Registro" },
      { title: "Apps Script", detail: "Lógica", hot: true },
      { title: "Sheets", detail: "Datos operativos" },
      { title: "Reporte", detail: "Power BI" },
      { title: "Caja", detail: "Control diario" },
      { title: "Estados de cuenta", detail: "Por cliente" },
    ],
    links: [],
  },
  {
    slug: "lobo-go",
    name: "Lobo.Go — Seguimiento de entregas web y Android",
    category: "integracion",
    categoryLabel: "Operación propia · En producción",
    status: "En producción",
    role: "Desarrollador full-stack",
    problem:
      "La operación necesita registrar entregas, consultar estados y monitorear el seguimiento desde web y Android con datos validados.",
    solution:
      "Plataforma web React/Vite y app Android con Capacitor conectadas a una API REST AdonisJS con autenticación, validación y monitoreo en vivo, desplegada con Docker y Railway.",
    highlights: [
      "Seguimiento de entregas",
      "Monitoreo en vivo",
      "Autenticación",
      "Validación de datos",
      "Web y Android",
    ],
    stack: ["TypeScript", "React", "Vite", "Capacitor", "AdonisJS", "MySQL", "Docker", "Railway"],
    note: "La web/Android vive fuera del repo de la API; ese repositorio no se enlaza hasta auditarlo.",
    visual: "architecture",
    visualTitle: "App + API · Ilustrativo",
    visualItems: [
      { title: "Web / Android", detail: "React · Capacitor", hot: true },
      { title: "API REST", detail: "AdonisJS · TypeScript" },
      { title: "MySQL", detail: "Datos de entregas" },
      { title: "Entregas", detail: "Seguimiento en vivo" },
      { title: "Android", detail: "Capacitor" },
      { title: "Despliegue", detail: "Docker → Railway" },
    ],
    links: [],
  },
  {
    slug: "asistogo",
    name: "AsistoGo — Asistencia escolar",
    category: "web-movil",
    categoryLabel: "Aplicación institucional",
    status: "Web y móvil",
    role: "Desarrollador full-stack",
    problem:
      "Una institución educativa necesita registrar la asistencia del personal y consultarla de forma clara desde web y móvil.",
    solution:
      "Aplicación web y Android con Vue, Quasar y Capacitor, consumo de API con Axios y visualización de asistencia con gráficos ECharts.",
    highlights: ["Registro de asistencia", "Consulta por personal", "Gráficos", "Web y Android"],
    stack: ["Vue", "Quasar", "Capacitor", "Axios", "ECharts", "Android"],
    note: "Sin enlace al repositorio hasta retirar el keystore público del historial y valorar rotación.",
    visual: "modules",
    visualTitle: "Asistencia escolar · Ilustrativo",
    visualItems: [
      { title: "Registro", detail: "Entrada y salida", hot: true },
      { title: "Personal", detail: "Consulta" },
      { title: "Gráficos", detail: "ECharts" },
      { title: "Android", detail: "Capacitor" },
    ],
    links: [],
  },
  {
    slug: "home-plus",
    name: "Home Plus — Servicio comunitario y permisos",
    category: "web-movil",
    categoryLabel: "Servicio comunitario · Trabajo colaborativo",
    status: "Aplicación Android + API",
    role: "Desarrollador en equipo",
    problem:
      "La gestión de servicio comunitario y permisos necesita solicitudes controladas, avisos oportunos y exportación de información.",
    solution:
      "Aplicación Android desarrollada en colaboración, con notificaciones push, exportación a Excel y API propia con autenticación JWT.",
    highlights: ["Permisos", "Notificaciones push", "Exportación a Excel", "API con JWT"],
    stack: ["Vue", "Quasar", "Capacitor", "Android", "Firebase", "AdonisJS", "MySQL"],
    note: "Proyecto colaborativo; sin enlaces hasta limpiar keystores públicos del historial y revisar credenciales.",
    visual: "architecture",
    visualTitle: "App + API · Ilustrativo",
    visualItems: [
      { title: "App Android", detail: "Vue · Quasar", hot: true },
      { title: "API · JWT", detail: "AdonisJS" },
      { title: "MySQL", detail: "Datos" },
      { title: "Push", detail: "Firebase" },
      { title: "Excel", detail: "Exportación XLSX" },
      { title: "Permisos", detail: "Solicitud y control" },
    ],
    links: [],
  },
];

export const experience = [
  {
    period: "Febrero 2026 — Actualidad",
    role: "Administrador de Sistemas y Desarrollador de Software Interno",
    company: "Inversiones Ferreteras Lobo Gold C.A.",
    bullets: [
      "Administración de infraestructura cliente-servidor, red local y datos del ERP de facturación.",
      "Desarrollo de una aplicación interna de trazabilidad de despachos en tiempo real, integrando una app en red local con una API REST en Railway.",
      "Parametrización comercial de líneas de inventario, matrices de precios y cuentas por pagar.",
      "Control de inventario y soporte operativo de punto de venta.",
    ],
  },
  {
    period: "Agosto 2025 — Febrero 2026",
    role: "Soporte Técnico",
    company: "TheCorpTech",
    bullets: [
      "Instalación, configuración y soporte de Saint ERP y SimplitPOS.",
      "Acompañamiento operativo a usuarios de sistemas comerciales y punto de venta.",
    ],
  },
  {
    period: "En paralelo con mi empleo en empresas",
    role: "Desarrollador Full-Stack Freelance / proyectos personales",
    company: "Trabajo remoto",
    bullets: [
      "Desarrollo y mantenimiento de sistemas en producción para operaciones comerciales e institucionales.",
      "Aplicaciones multiplataforma y sistemas de gestión, entre ellos Nega POS y Hebra.",
      "APIs REST y bases de datos relacionales con Node.js, AdonisJS y MySQL.",
      "Automatización con bots de Telegram y WhatsApp e integraciones API.",
      "Despliegue y operación con Docker y Railway; reportes con Power BI y SQL Server cuando aplica.",
    ],
  },
  {
    period: "Noviembre 2020 — Julio 2021",
    role: "Análisis y diseño de aplicaciones",
    company: "RemessWorld",
    bullets: [
      "Diagramas de flujo y diseño de componentes para aplicaciones web.",
      "Integración con APIs externas y trabajo con microservicios.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Vue.js",
      "Quasar",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Zod",
    ],
  },
  {
    title: "Backend",
    skills: ["Node.js", "AdonisJS", "APIs REST", "Google Apps Script"],
  },
  {
    title: "Datos",
    skills: ["MySQL", "SQL Server", "Modelado relacional"],
  },
  {
    title: "Móvil y escritorio",
    skills: ["Capacitor", "Android", "Electron"],
  },
  {
    title: "Despliegue",
    skills: ["Docker", "Railway", "GitHub Actions"],
  },
  {
    title: "Automatización y reportes",
    skills: ["Bots de Telegram", "Bots de WhatsApp", "Excel / VBA", "Power BI"],
  },
  {
    title: "Herramientas",
    skills: ["Git", "GitHub", "pnpm"],
  },
  {
    title: "Forma de trabajo",
    skills: ["Sistemas en producción", "Monorepos", "Trabajo en equipo", "Remoto"],
  },
];

export const education = {
  period: "2018 — 2024",
  title: "Técnico Superior en Informática",
  institution: "Instituto Universitario Adventista de Venezuela (IUNAV)",
};

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Básico · lectura técnica" },
];

export const contact = {
  kicker: "Contacto",
  title: "¿Construimos tu próximo sistema?",
  intro:
    "Estoy disponible para trabajo remoto: sistemas de gestión, APIs, aplicaciones web y móviles, o automatización de procesos que hoy se hacen a mano. Escríbeme y conversamos sobre tu proyecto.",
  emailSubject: "Contacto desde tu portafolio",
};

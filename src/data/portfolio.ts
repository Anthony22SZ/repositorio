// ─────────────────────────────────────────────────────────────
// Todo el contenido del portafolio vive aquí.
// Para agregar un proyecto, certificado o tecnología, edita estas listas.
// Los íconos están en /public/icons, las capturas en /public/projects
// y las imágenes o PDF de certificados en /public/certificates.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Anthony Sanchez',
  fullName: 'Anthony Steven Sanchez Diaz',
  location: 'Tegucigalpa, Honduras',
  headline:
    'Desarrollador web full stack. Construyo sistemas de gestión para empresas e instituciones, del modelo de datos a la interfaz.',
  summary:
    'Egresado de Informática Administrativa (UNAH). Práctica profesional en la DEGT-UNAH, donde coordiné equipos de desarrollo de sistemas académicos y administrativos para la universidad.',
  availability:
    'Disponible para oportunidades como desarrollador web, presencial en Tegucigalpa o remoto.',
};

// Cifras que aparecen bajo el título del inicio.
// Los proyectos y los sistemas UNAH se calculan solos más abajo (ver `stats`).
export const extraStats = [
  { value: '+11 mil', label: 'empleados cubiertos por el sistema de evaluación' },
  { value: '2023', label: 'año en que empecé a desarrollar sistemas' },
];

export const contact = [
  { label: '[TU CORREO]', href: 'mailto:[TU CORREO]' },
  { label: 'github.com/[TU USUARIO]', href: 'https://github.com/[TU USUARIO]' },
  { label: 'linkedin.com/in/[TU PERFIL]', href: 'https://linkedin.com/in/[TU PERFIL]' },
];

export type Tech = { name: string; icon: string; note?: string };
export type TechGroup = { title: string; items: Tech[]; description?: string; highlight?: boolean };

export const stack: TechGroup[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'Angular', icon: 'angular' },
      { name: 'Next.js', icon: 'nextjs', note: 'básico' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Laravel', icon: 'laravel' },
      { name: 'Node.js', icon: 'nodejs' },
    ],
  },
  {
    title: 'Bases de datos',
    items: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQL Server', icon: 'sqlserver' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
];

export const tools: TechGroup[] = [
  {
    title: 'Control de versiones y gestión',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Notion', icon: 'notion' },
      { name: 'Trello', icon: 'trello' },
      { name: 'Jira', icon: 'jira' },
    ],
  },
  {
    title: 'Desarrollo asistido por IA',
    highlight: true,
    items: [
      { name: 'Gemini Antigravity', icon: 'antigravity' },
      { name: 'Claude Code', icon: 'claude' },
    ],
    description: 'Uso agentes de IA para acelerar el desarrollo, revisar código y documentar.',
  },
];

// Tipos de proyecto: definen el color de la etiqueta.
export const projectKinds = {
  practica: { label: 'Práctica DEGT-UNAH', bg: '#1E2A3A', fg: '#A9CBF2' },
  encargo: { label: 'Proyecto por encargo', bg: '#352A1C', fg: '#F2C894' },
  academico: { label: 'Proyecto académico', bg: '#2E2238', fg: '#D7B8F2' },
  qa: { label: 'Aseguramiento de calidad', bg: '#13283A', fg: '#9FD8E8' },
} as const;

export type Project = {
  title: string;
  /** Nombre corto que aparece en la línea de tiempo. */
  short: string;
  /** Período o año, p. ej. '2024' o 'Ene – Jun 2025'. Se muestra en la línea de tiempo. */
  period?: string;
  kind: keyof typeof projectKinds;
  role: string;
  description: string;
  /**
   * Capturas dentro de /public, p. ej. { src: '/projects/x.jpg', caption: '...' }.
   * La primera es la portada; al hacer clic se abre la galería con todas.
   * Sin imágenes se muestra un recuadro "Captura pendiente".
   */
  images?: { src: string; caption: string }[];
  /** Funcionalidades destacadas, en viñetas. */
  highlights?: string[];
  modules?: string[];
  tech?: string[];
  link?: string;
};

// En orden cronológico: el primero es el más antiguo.
export const projects: Project[] = [
  {
    title: 'Sistema de gestión empresarial — Danielas Leather',
    short: 'Danielas Leather',
    period: '2023',
    kind: 'academico',
    role: 'Coordinador del equipo de desarrollo',
    description:
      'Sistema integral para la empresa Danielas Leather que centraliza la operación del negocio en siete módulos:',
    modules: ['Inventario', 'Personal', 'Clientes', 'Proveedores', 'Ventas', 'Compras', 'Facturación'],
  },
  {
    title: 'Sistema de Ambassadors for Christ',
    short: 'Ambassadors for Christ',
    period: '2024',
    kind: 'qa',
    role: 'QA, pruebas y control de calidad',
    description:
      'Pruebas funcionales del sistema de Ambassadors for Christ: detección y reporte de errores para asegurar su calidad antes de cada entrega. [DESCRIBE QUÉ HACE EL SISTEMA]',
  },
  {
    title: 'Sistema de gestión académica de pregrado',
    short: 'Pregrado UNAH',
    period: '2026',
    kind: 'practica',
    role: 'Coordinador del equipo de desarrollo · Frontend',
    description:
      'Sistema para la gestión académica de los estudiantes de pregrado de la Universidad Nacional Autónoma de Honduras.',
    highlights: [
      'Acceso por perfiles: docente, jefe de departamento, coordinador de carrera, decanos, secretaría académica y más.',
      'Panel de inicio con indicadores de planificación y matrícula por período, y gráficos por asignatura, edificio, modalidad y centro.',
      'Módulos de planificación académica, aulas asignadas, ocupación de aulas, baja de matrícula y registro de calificaciones.',
      'Buscador global de módulos y submenús, y modo claro y oscuro.',
    ],
    images: [
      { src: '/projects/pregrado/01-seleccion-rol.jpg', caption: 'Selección del perfil de acceso' },
      { src: '/projects/pregrado/02-dashboard.jpg', caption: 'Panel de planificación y matrícula (modo claro)' },
      { src: '/projects/pregrado/03-planificacion.jpg', caption: 'Módulo de planificación académica' },
      { src: '/projects/pregrado/04-busqueda.jpg', caption: 'Buscador global de módulos' },
    ],
    tech: ['Angular'],
  },
  {
    title: 'Sistema de gestión académica de postgrado',
    short: 'Postgrado UNAH',
    period: '2026',
    kind: 'practica',
    role: 'Coordinador del equipo de desarrollo · Frontend',
    description:
      'Sistema para la gestión académica y los procesos de admisión de los programas de postgrado de la UNAH.',
    highlights: [
      'Sitio público con la oferta académica de maestrías y seguimiento de postulaciones para aspirantes.',
      'Accesos por perfil: estudiantes, docentes, coordinadores de posgrado, coordinador general, administrativos y coordinación DSA.',
      'Importación de Excel por etapas: carga y validación del archivo, revisión y guardado, y registros confirmados.',
      'Seguimiento de postulantes por proceso de admisión: asistencia, calificación y paso a la siguiente etapa, con generación de reportes en Excel.',
    ],
    images: [
      { src: '/projects/postgrado/01-inicio.jpg', caption: 'Sitio público con la oferta de posgrados' },
      { src: '/projects/postgrado/02-login-dsa.jpg', caption: 'Inicio de sesión de la coordinación DSA' },
      { src: '/projects/postgrado/03-generar-excel.jpg', caption: 'Generación de Excel por proceso de admisión' },
      { src: '/projects/postgrado/04-importar-excel.jpg', caption: 'Importación y validación de Excel' },
      { src: '/projects/postgrado/05-registros-confirmados.jpg', caption: 'Registros confirmados y paso a la siguiente etapa' },
    ],
    tech: ['Angular'],
  },
  {
    title: 'Sistema de evaluación de personal',
    short: 'Evaluación de personal',
    period: '2026',
    kind: 'practica',
    role: 'Coordinador del equipo de desarrollo · Frontend',
    description:
      'Plataforma para gestionar y dar seguimiento a la valoración del desempeño del personal administrativo y de servicios de la UNAH.',
    highlights: [
      'Panel de avance del período: cobertura del personal evaluado, encuestas acumuladas por mes y filtros por tipo de encuesta, centro y año, con exportación a Excel.',
      'Portal del colaborador con autoevaluación, valoración del jefe inmediato y evaluación de colaboradores a cargo.',
      'Administración de menús dinámicos de la barra lateral y gestión de roles y permisos.',
    ],
    images: [
      { src: '/projects/evaluacion/01-avance.jpg', caption: 'Panel de avance del período de valoración' },
      { src: '/projects/evaluacion/02-portal-colaborador.jpg', caption: 'Portal del colaborador' },
      { src: '/projects/evaluacion/03-menus.jpg', caption: 'Administración de menús y opciones' },
    ],
    tech: ['Angular'],
  },
  {
    title: 'Seguimiento de certificados de transporte — IAGSA',
    short: 'IAGSA',
    period: '2026',
    kind: 'encargo',
    role: 'Desarrollo individual, de principio a fin',
    description:
      'Sistema de seguimiento y gestión de certificados de transporte para IAGSA (Ingeniería Agrícola y Ganadera): controla cada carga desde la cosecha en la finca hasta su recepción y clasificación en planta.',
    highlights: [
      'Flujo por etapas: cosecha, recepción en planta e inventario, con el estado de cada certificado (enviado, finalizado, con discrepancia o anulado).',
      'Registro de certificados con datos del transporte y líneas de producto por cultivo, invernadero o lote, presentación y unidad de medida.',
      'Comparativa entre lo despachado en campo y lo recibido en planta, con cálculo de diferencias, e impresión y reimpresión de certificados.',
      'Clasificación del inventario recibido por categorías, destrucción y rechazo.',
      'Catálogos de fincas, cultivos, zonas, clientes, técnicos, motoristas, vehículos, grados y unidades de medida.',
      'Roles y permisos configurables por pantalla y acción, y gestión de usuarios.',
      'En desarrollo: etapa de despacho, para completar el recorrido de la carga hasta su salida.',
    ],
    images: [
      { src: '/projects/iagsa/01-login.jpg', caption: 'Acceso al sistema' },
      { src: '/projects/iagsa/02-certificados.jpg', caption: 'Historial de certificados de transporte con filtros' },
      { src: '/projects/iagsa/03-acciones.jpg', caption: 'Acciones del certificado: ver, imprimir, editar o anular' },
      { src: '/projects/iagsa/04-nuevo-certificado.jpg', caption: 'Registro de un nuevo certificado' },
      { src: '/projects/iagsa/05-detalle.jpg', caption: 'Detalle: despachado en campo frente a recibido en planta' },
      { src: '/projects/iagsa/06-clasificar-inventario.jpg', caption: 'Clasificación del inventario por categorías' },
      { src: '/projects/iagsa/07-roles-permisos.jpg', caption: 'Roles y permisos del sistema' },
    ],
    tech: ['Angular', 'Supabase'],
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string; // p. ej. '2025' o 'Mar 2025'
  /** Enlace de verificación o ruta a un archivo en /public/certificates */
  url?: string;
  image?: string;
};

// Reemplaza estos ejemplos con tus certificados reales.
export const certificates: Certificate[] = [
  { title: '[NOMBRE DEL CERTIFICADO]', issuer: '[INSTITUCIÓN]', date: '[AÑO]' },
  { title: '[NOMBRE DEL CERTIFICADO]', issuer: '[INSTITUCIÓN]', date: '[AÑO]' },
];

export const stats = [
  { value: String(projects.length), label: 'proyectos desarrollados' },
  {
    value: String(projects.filter((p) => p.kind === 'practica').length),
    label: 'sistemas institucionales para la UNAH',
  },
  ...extraStats,
];

// Capturas que se muestran en el inicio. `project` es el nombre corto del proyecto;
// al hacer clic se abre ese proyecto en la línea de tiempo.
export const heroShots = [
  { project: 'Pregrado UNAH', src: '/projects/pregrado/02-dashboard.jpg' },
  { project: 'IAGSA', src: '/projects/iagsa/02-certificados.jpg' },
  { project: 'Postgrado UNAH', src: '/projects/postgrado/01-inicio.jpg' },
];

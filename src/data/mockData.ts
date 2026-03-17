// Types
export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  avatar: string;
  plan: 'basic' | 'professional' | 'enterprise';
  status: 'active' | 'inactive' | 'pending';
  tenderCount: number;
  successRate: number;
  createdAt: string;
  lastLogin: string;
  searchKeywords: string[];
}

export interface Tender {
  id: string;
  title: string;
  entity: string;
  entityLogo: string;
  description: string;
  budget: number;
  deadline: string;
  publishedAt: string;
  status: 'pending' | 'analysis' | 'process' | 'submitted';
  category: string;
  location: string;
  documentCount: number;
  aiScore: number;
  aiSummary: string;
  requirements: string[];
  isNew: boolean;
  url: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'xls' | 'img';
  size: string;
  tenderId: string;
  uploadedAt: string;
  category: 'pliego' | 'propuesta' | 'anexo' | 'certificado';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'new_tender' | 'deadline' | 'status_change' | 'ai_complete';
  read: boolean;
  createdAt: string;
  tenderId?: string;
}

export interface AIAnalysis {
  id: string;
  tenderId: string;
  summary: string;
  keyRequirements: string[];
  eligibilityCriteria: string[];
  evaluationCriteria: { name: string; weight: number }[];
  estimatedEffort: string;
  winProbability: number;
  recommendations: string[];
  risks: string[];
  createdAt: string;
}

export interface Proposal {
  id: string;
  tenderId: string;
  title: string;
  content: string;
  status: 'draft' | 'review' | 'final';
  createdAt: string;
  updatedAt: string;
  aiGenerated: boolean;
}

// Mock Data
export const clients: Client[] = [
  {
    id: '1',
    name: 'María González',
    email: 'maria@constructora-abc.com',
    company: 'Constructora ABC S.A.',
    phone: '+54 11 4567-8901',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    plan: 'enterprise',
    status: 'active',
    tenderCount: 45,
    successRate: 72,
    createdAt: '2024-01-15',
    lastLogin: '2026-03-17T08:30:00',
    searchKeywords: ['construcción', 'obras públicas', 'infraestructura'],
  },
  {
    id: '2',
    name: 'Carlos Rodríguez',
    email: 'carlos@tech-solutions.com',
    company: 'Tech Solutions SRL',
    phone: '+54 11 5678-9012',
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    plan: 'professional',
    status: 'active',
    tenderCount: 28,
    successRate: 65,
    createdAt: '2024-03-20',
    lastLogin: '2026-03-16T14:20:00',
    searchKeywords: ['software', 'sistemas', 'tecnología'],
  },
  {
    id: '3',
    name: 'Ana Martínez',
    email: 'ana@servicios-integrales.com',
    company: 'Servicios Integrales SA',
    phone: '+54 11 6789-0123',
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    plan: 'basic',
    status: 'active',
    tenderCount: 12,
    successRate: 50,
    createdAt: '2024-06-10',
    lastLogin: '2026-03-15T10:45:00',
    searchKeywords: ['servicios', 'mantenimiento', 'limpieza'],
  },
  {
    id: '4',
    name: 'Roberto Sánchez',
    email: 'roberto@medical-supply.com',
    company: 'Medical Supply Corp',
    phone: '+54 11 7890-1234',
    avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
    plan: 'professional',
    status: 'pending',
    tenderCount: 0,
    successRate: 0,
    createdAt: '2026-03-10',
    lastLogin: '2026-03-10T16:00:00',
    searchKeywords: ['salud', 'equipamiento médico', 'insumos'],
  },
  {
    id: '5',
    name: 'Laura Fernández',
    email: 'laura@consultores-legales.com',
    company: 'Consultores Legales Asociados',
    phone: '+54 11 8901-2345',
    avatar: 'https://randomuser.me/api/portraits/women/5.jpg',
    plan: 'enterprise',
    status: 'inactive',
    tenderCount: 67,
    successRate: 78,
    createdAt: '2023-08-05',
    lastLogin: '2026-02-20T09:15:00',
    searchKeywords: ['consultoría', 'legal', 'asesoramiento'],
  },
];

export const tenders: Tender[] = [
  {
    id: '1',
    title: 'Construcción de Centro de Salud Municipal',
    entity: 'Ministerio de Salud',
    entityLogo: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=100&h=100&fit=crop',
    description: 'Construcción de un nuevo centro de salud de atención primaria en zona norte, incluyendo consultorios, sala de emergencias y área administrativa.',
    budget: 45000000,
    deadline: '2026-04-15',
    publishedAt: '2026-03-10',
    status: 'analysis',
    category: 'Construcción',
    location: 'Buenos Aires',
    documentCount: 8,
    aiScore: 85,
    aiSummary: 'Proyecto de alta viabilidad. Requisitos técnicos alineados con capacidades de la empresa. Se recomienda presentar propuesta.',
    requirements: ['Experiencia en obras de salud', 'Certificación ISO 9001', 'Capital mínimo $10M'],
    isNew: false,
    url: 'https://compras.gob.ar/licitacion/123',
  },
  {
    id: '2',
    title: 'Sistema de Gestión Documental Digital',
    entity: 'Secretaría de Modernización',
    entityLogo: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=100&h=100&fit=crop',
    description: 'Desarrollo e implementación de un sistema integral de gestión documental digital para la administración pública provincial.',
    budget: 12500000,
    deadline: '2026-04-01',
    publishedAt: '2026-03-15',
    status: 'pending',
    category: 'Tecnología',
    location: 'Córdoba',
    documentCount: 5,
    aiScore: 92,
    aiSummary: 'Excelente oportunidad. Todos los requisitos técnicos se cumplen. Probabilidad de éxito alta.',
    requirements: ['Experiencia en sistemas gubernamentales', 'Equipo certificado', 'Soporte 24/7'],
    isNew: true,
    url: 'https://compras.gob.ar/licitacion/124',
  },
  {
    id: '3',
    title: 'Suministro de Equipamiento Hospitalario',
    entity: 'Hospital Central',
    entityLogo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=100&h=100&fit=crop',
    description: 'Adquisición de equipamiento médico especializado para las áreas de traumatología y cardiología del hospital central.',
    budget: 28000000,
    deadline: '2026-03-28',
    publishedAt: '2026-03-01',
    status: 'process',
    category: 'Salud',
    location: 'Mendoza',
    documentCount: 12,
    aiScore: 78,
    aiSummary: 'Proyecto viable pero competitivo. Se requiere propuesta diferenciada en servicio post-venta.',
    requirements: ['Distribución autorizada', 'Garantía mínima 3 años', 'Capacitación incluida'],
    isNew: false,
    url: 'https://compras.gob.ar/licitacion/125',
  },
  {
    id: '4',
    title: 'Mantenimiento de Red Vial Provincial',
    entity: 'Dirección de Vialidad',
    entityLogo: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=100&h=100&fit=crop',
    description: 'Servicio de mantenimiento preventivo y correctivo de 500km de red vial provincial durante 24 meses.',
    budget: 85000000,
    deadline: '2026-04-30',
    publishedAt: '2026-03-12',
    status: 'pending',
    category: 'Infraestructura',
    location: 'Santa Fe',
    documentCount: 15,
    aiScore: 70,
    aiSummary: 'Proyecto de gran envergadura. Requiere asociación estratégica para cumplir con requisitos de capacidad operativa.',
    requirements: ['Flota mínima 50 vehículos', 'Experiencia 10 años', 'Certificación vial'],
    isNew: true,
    url: 'https://compras.gob.ar/licitacion/126',
  },
  {
    id: '5',
    title: 'Servicio de Seguridad Informática',
    entity: 'Banco Provincia',
    entityLogo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&h=100&fit=crop',
    description: 'Contratación de servicios de ciberseguridad, monitoreo y respuesta a incidentes para la infraestructura bancaria.',
    budget: 18500000,
    deadline: '2026-04-10',
    publishedAt: '2026-03-08',
    status: 'submitted',
    category: 'Tecnología',
    location: 'Buenos Aires',
    documentCount: 7,
    aiScore: 88,
    aiSummary: 'Propuesta presentada. Alta compatibilidad técnica. Esperando resultados de evaluación.',
    requirements: ['Certificación ISO 27001', 'SOC 24/7', 'Referencias bancarias'],
    isNew: false,
    url: 'https://compras.gob.ar/licitacion/127',
  },
  {
    id: '6',
    title: 'Consultoría en Transformación Digital',
    entity: 'Gobierno de la Ciudad',
    entityLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
    description: 'Servicios de consultoría para el diseño e implementación de estrategia de transformación digital gubernamental.',
    budget: 9800000,
    deadline: '2026-04-20',
    publishedAt: '2026-03-16',
    status: 'pending',
    category: 'Consultoría',
    location: 'Buenos Aires',
    documentCount: 4,
    aiScore: 95,
    aiSummary: 'Máxima compatibilidad detectada. Experiencia previa con cliente similar. Prioridad alta.',
    requirements: ['Metodología ágil', 'Experiencia gobierno', 'Equipo senior'],
    isNew: true,
    url: 'https://compras.gob.ar/licitacion/128',
  },
];

export const documents: Document[] = [
  { id: '1', name: 'Pliego de Bases y Condiciones.pdf', type: 'pdf', size: '2.4 MB', tenderId: '1', uploadedAt: '2026-03-10', category: 'pliego' },
  { id: '2', name: 'Especificaciones Técnicas.pdf', type: 'pdf', size: '1.8 MB', tenderId: '1', uploadedAt: '2026-03-10', category: 'pliego' },
  { id: '3', name: 'Formulario de Presentación.doc', type: 'doc', size: '450 KB', tenderId: '1', uploadedAt: '2026-03-11', category: 'anexo' },
  { id: '4', name: 'Propuesta Económica.xls', type: 'xls', size: '180 KB', tenderId: '1', uploadedAt: '2026-03-12', category: 'propuesta' },
  { id: '5', name: 'Certificado ISO 9001.pdf', type: 'pdf', size: '520 KB', tenderId: '1', uploadedAt: '2026-03-12', category: 'certificado' },
  { id: '6', name: 'Pliego Licitación Software.pdf', type: 'pdf', size: '3.1 MB', tenderId: '2', uploadedAt: '2026-03-15', category: 'pliego' },
  { id: '7', name: 'Requisitos Técnicos.pdf', type: 'pdf', size: '890 KB', tenderId: '2', uploadedAt: '2026-03-15', category: 'pliego' },
  { id: '8', name: 'Propuesta Técnica Draft.doc', type: 'doc', size: '1.2 MB', tenderId: '3', uploadedAt: '2026-03-05', category: 'propuesta' },
];

export const notifications: Notification[] = [
  {
    id: '1',
    title: 'Nueva licitación detectada',
    message: 'Se encontró una nueva licitación que coincide con tus criterios: "Consultoría en Transformación Digital"',
    type: 'new_tender',
    read: false,
    createdAt: '2026-03-17T08:00:00',
    tenderId: '6',
  },
  {
    id: '2',
    title: 'Análisis IA completado',
    message: 'El análisis de inteligencia artificial para "Sistema de Gestión Documental Digital" está listo.',
    type: 'ai_complete',
    read: false,
    createdAt: '2026-03-16T14:30:00',
    tenderId: '2',
  },
  {
    id: '3',
    title: 'Fecha límite próxima',
    message: 'La licitación "Suministro de Equipamiento Hospitalario" vence en 11 días.',
    type: 'deadline',
    read: true,
    createdAt: '2026-03-15T09:00:00',
    tenderId: '3',
  },
  {
    id: '4',
    title: 'Cambio de estado',
    message: 'Tu propuesta para "Servicio de Seguridad Informática" ha sido recibida correctamente.',
    type: 'status_change',
    read: true,
    createdAt: '2026-03-14T16:45:00',
    tenderId: '5',
  },
  {
    id: '5',
    title: 'Nueva licitación detectada',
    message: 'Se encontró una nueva licitación: "Mantenimiento de Red Vial Provincial"',
    type: 'new_tender',
    read: true,
    createdAt: '2026-03-12T10:15:00',
    tenderId: '4',
  },
];

export const aiAnalyses: AIAnalysis[] = [
  {
    id: '1',
    tenderId: '1',
    summary: 'Licitación para construcción de centro de salud con requisitos técnicos estándar. El proyecto presenta buena viabilidad para empresas con experiencia en obras de salud.',
    keyRequirements: [
      'Experiencia mínima de 5 años en construcción de establecimientos de salud',
      'Capacidad financiera demostrable superior a $10.000.000',
      'Certificación ISO 9001 vigente',
      'Equipo técnico con matriculación profesional',
    ],
    eligibilityCriteria: [
      'Inscripción en registro de proveedores del estado',
      'Libre deuda tributaria',
      'Antecedentes de obras similares completadas',
      'Póliza de caución vigente',
    ],
    evaluationCriteria: [
      { name: 'Propuesta Técnica', weight: 40 },
      { name: 'Propuesta Económica', weight: 35 },
      { name: 'Experiencia', weight: 15 },
      { name: 'Plazo de Ejecución', weight: 10 },
    ],
    estimatedEffort: '15-20 horas para preparación de propuesta completa',
    winProbability: 72,
    recommendations: [
      'Destacar proyectos similares completados exitosamente',
      'Incluir cronograma detallado con hitos claros',
      'Proponer valor agregado en sustentabilidad',
      'Presentar equipo técnico con certificaciones relevantes',
    ],
    risks: [
      'Alta competencia esperada (estimamos 8-12 oferentes)',
      'Plazo de ejecución ajustado requiere planificación precisa',
      'Requisitos de garantía elevados',
    ],
    createdAt: '2026-03-11T10:30:00',
  },
  {
    id: '2',
    tenderId: '2',
    summary: 'Excelente oportunidad en el sector tecnológico. Los requisitos técnicos se alinean perfectamente con las capacidades de desarrollo de la empresa.',
    keyRequirements: [
      'Experiencia en desarrollo de sistemas para gobierno',
      'Metodologías ágiles certificadas',
      'Infraestructura de hosting segura',
      'Soporte técnico 24/7',
    ],
    eligibilityCriteria: [
      'Registro de proveedor tecnológico',
      'Certificación de calidad de software',
      'Antecedentes en proyectos gubernamentales',
    ],
    evaluationCriteria: [
      { name: 'Solución Técnica', weight: 45 },
      { name: 'Precio', weight: 30 },
      { name: 'Experiencia', weight: 15 },
      { name: 'Soporte', weight: 10 },
    ],
    estimatedEffort: '25-30 horas para preparación completa',
    winProbability: 85,
    recommendations: [
      'Demostrar casos de éxito en digitalización gubernamental',
      'Incluir demo de la plataforma propuesta',
      'Destacar capacidades de integración',
      'Proponer plan de migración detallado',
    ],
    risks: [
      'Competencia de grandes consultoras',
      'Requisitos de SLA exigentes',
    ],
    createdAt: '2026-03-16T09:00:00',
  },
];

export const proposals: Proposal[] = [
  {
    id: '1',
    tenderId: '1',
    title: 'Propuesta Técnica - Centro de Salud Municipal',
    content: 'Propuesta preliminar generada por IA para la construcción del centro de salud...',
    status: 'draft',
    createdAt: '2026-03-12T11:00:00',
    updatedAt: '2026-03-14T15:30:00',
    aiGenerated: true,
  },
  {
    id: '2',
    tenderId: '5',
    title: 'Propuesta Final - Seguridad Informática',
    content: 'Propuesta completa para servicios de ciberseguridad...',
    status: 'final',
    createdAt: '2026-03-05T09:00:00',
    updatedAt: '2026-03-08T18:00:00',
    aiGenerated: false,
  },
];

export const stats = {
  totalTenders: 156,
  activeTenders: 24,
  wonTenders: 45,
  successRate: 68,
  totalValue: 285000000,
  pendingAnalysis: 8,
  submittedThisMonth: 12,
  newThisWeek: 6,
};

export const adminStats = {
  totalClients: 127,
  activeClients: 98,
  totalRevenue: 4850000,
  monthlyGrowth: 12.5,
  tendersProcessed: 1245,
  aiAnalysesRun: 3420,
  avgSuccessRate: 65,
  systemUptime: 99.9,
};

export const categories = [
  'Construcción',
  'Tecnología',
  'Salud',
  'Infraestructura',
  'Consultoría',
  'Servicios',
  'Suministros',
  'Educación',
];

export const tenderStatuses = [
  { id: 'pending', label: 'Pendiente', color: 'badge-pending' },
  { id: 'analysis', label: 'En Análisis', color: 'badge-analysis' },
  { id: 'process', label: 'En Proceso', color: 'badge-process' },
  { id: 'submitted', label: 'Presentada', color: 'badge-submitted' },
];

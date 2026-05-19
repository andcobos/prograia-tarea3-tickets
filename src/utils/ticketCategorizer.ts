export type TicketCategory = 'auth' | 'billing' | 'performance' | 'general';
export type TicketPriority = 'high' | 'medium' | 'low';

export interface TicketResult {
  category: TicketCategory;
  priority: TicketPriority;
}

const CATEGORY_KEYWORDS: Record<Exclude<TicketCategory, 'general'>, string[]> = {
  auth: [
    'inicio de sesion', 'iniciar sesion', 'login', 'contrasena', 'password',
    'acceso', 'acceder', 'cuenta', 'credenciales', 'bloqueado'
  ],
  billing: [
    'pago', 'pagos', 'factura', 'facturas', 'cobro', 'cobros',
    'suscripcion', 'suscripciones', 'tarjeta', 'reembolso'
  ],
  performance: [
    'lentitud', 'lento', 'carga', 'no carga', 'rendimiento',
    'lag', 'trabado', 'lagueado', 'velocidad', 'caido'
  ]
};

const PRIORITY_KEYWORDS: Record<Exclude<TicketPriority, 'low'>, string[]> = {
  high: [
    'no puedo trabajar', 'cobro incorrecto', 'cobros incorrectos',
    'critico', 'urgente', 'emergencia', 'bloqueado', 'caido', 'no funciona', 'no me carga',
  ],
  medium: [
    'afecta', 'importante', 'falla', 'falla', 'error',
    'incomodo', 'funcionalidad'
  ]
};

const normalizeText = (text: string): string => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
};

const matchKeywords = (text: string, keywords: string[]): boolean => {
  return keywords.some(keyword => {
    // Si la palabra clave tiene múltiples palabras, la buscamos tal cual
    if (keyword.includes(' ')) {
      return text.includes(keyword);
    }
    // Si es una sola palabra, usamos regex para coincidencia exacta
    const regex = new RegExp(`\\b${keyword}\\b`);
    return regex.test(text);
  });
};

const determineCategory = (normalizedText: string): TicketCategory => {
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (matchKeywords(normalizedText, keywords)) {
      return category as TicketCategory;
    }
  }
  return 'general';
};

const determinePriority = (normalizedText: string, category: TicketCategory): TicketPriority => {
  // Edge Case (Regla Crítica): Si es billing y menciona "incorrecto", "error" o "doble" -> HIGH
  if (category === 'billing') {
    const billingHighRiskKeywords = ['incorrecto', 'error', 'doble'];
    if (matchKeywords(normalizedText, billingHighRiskKeywords)) {
      return 'high';
    }
  }

  for (const [priority, keywords] of Object.entries(PRIORITY_KEYWORDS)) {
    if (matchKeywords(normalizedText, keywords)) {
      return priority as TicketPriority;
    }
  }

  return 'low'; // Fallback para consultas generales o bajo impacto
};

/**
 * Función principal para procesar un ticket.
 * Analiza el texto y retorna la categoría y la prioridad calculadas.
 * 
 * @param ticketText - El texto del problema o consulta
 * @returns {TicketResult} - Objeto con la categoría y prioridad asignadas
 */
export const processTicket = (ticketText: string): TicketResult => {
  if (!ticketText || typeof ticketText !== 'string' || !ticketText.trim()) {
    return { category: 'general', priority: 'low' };
  }

  const normalizedText = normalizeText(ticketText);
  const category = determineCategory(normalizedText);
  const priority = determinePriority(normalizedText, category);

  return { category, priority };
};

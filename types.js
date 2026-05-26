/**
 * @typedef {Object} Service
 * @property {string} id - UUID
 * @property {string} name - Nombre del servicio
 * @property {string|null} description - Descripción corta
 * @property {number} duration_minutes - Duración en minutos
 * @property {boolean} is_active - Activo/inactivo
 * @property {string} created_at - Timestamp ISO
 * @property {Price[]} prices - Precios asociados (cuando se hace JOIN)
 */

/**
 * @typedef {Object} Price
 * @property {string} id - UUID
 * @property {string} service_id - UUID del servicio padre
 * @property {number} amount - Precio (ej: 18000.00)
 * @property {string} currency - Código ISO 4217 (default 'COP')
 * @property {string|null} label - Etiqueta (ej: "Precio normal")
 * @property {boolean} is_active - Activo/inactivo
 * @property {string} created_at - Timestamp ISO
 */

/**
 * @typedef {Object} ServiceWithActivePrice
 * @property {string} id
 * @property {string} name
 * @property {string|null} description
 * @property {number} duration_minutes
 * @property {boolean} is_active
 * @property {string} created_at
 * @property {Price|null} activePrice - Precio activo filtrado
 */

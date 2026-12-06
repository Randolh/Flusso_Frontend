import { apiRequest } from '../core/api.js';

/**
 * Consulta la bitacora de auditoria (solo ADMIN).
 * Se envian los mismos query params que acepta GET /api/audit:
 * page, size, search, date (YYYY-MM-DD), entityType y entityId.
 */
export function listarAuditoria(params = {}, signal) {
    return apiRequest('/audit', { params, signal });
}

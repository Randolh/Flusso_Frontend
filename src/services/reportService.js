
import { apiRequest } from '../core/api.js';

export function obtenerResumen(params = {}, signal) {
    return apiRequest('/reports/summary', { params, signal });
}

export function obtenerReporteAvanzado(params = {}, signal) {
    return apiRequest('/reports/advanced', { params, signal });
}

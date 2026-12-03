import { apiRequest } from '../core/api.js';

export function listarTecnicos(signal) {
    return apiRequest('/users/technicians', { signal });
}

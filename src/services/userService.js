
import { apiRequest } from '../core/api.js';

export function listarTecnicos(signal) {
    return apiRequest('/users/technicians', { signal });
}

export function listarUsuarios(signal) {
    return apiRequest('/users', { signal });
}

export function crearUsuario(datos, signal) {
    return apiRequest('/users', {
        method: 'POST',
        body: JSON.stringify(datos),
        signal
    });
}

export function cambiarRolUsuario(id, rol, signal) {
    return apiRequest(`/users/${id}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ rol }),
        signal
    });
}

export function cambiarEstadoUsuario(id, active, signal) {
    return apiRequest(`/users/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ active }),
        signal
    });
}

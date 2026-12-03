import { apiRequest } from '../core/api.js';

export function listarTickets(params = {}, signal) {
    return apiRequest('/tickets', { params, signal });
}

export function crearTicket({ titulo, descripcion, categoria, prioridad }) {
    return apiRequest('/tickets', {
        method: 'POST',
        body: JSON.stringify({ titulo, descripcion, categoria, prioridad })
    });
}

export function actualizarTicket(id, { titulo, descripcion, categoria, prioridad }) {
    return apiRequest(`/tickets/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ titulo, descripcion, categoria, prioridad })
    });
}

export function asignarTecnico(id, tecnicoId) {
    return apiRequest(`/tickets/${id}/assign`, {
        method: 'PATCH',
        body: JSON.stringify({ tecnicoId })
    });
}

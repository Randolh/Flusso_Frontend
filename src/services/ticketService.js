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

export function obtenerTicket(id, signal) {
    return apiRequest(`/tickets/${id}`, { signal });
}

export function cambiarEstadoTicket(id, estado) {
    return apiRequest(`/tickets/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ estado })
    });
}

export function listarComentariosTicket(id, signal) {
    return apiRequest(`/tickets/${id}/comments`, { signal });
}

export function crearComentarioTicket(id, contenido) {
    return apiRequest(`/tickets/${id}/comments`, {
        method: 'POST',
        body: JSON.stringify({ contenido })
    });
}

export function listarHistorialTicket(id, signal) {
    return apiRequest(`/tickets/${id}/history`, { signal });
}

export function listarTicketsVencidos(signal) {
    return apiRequest('/tickets/vencidos', { signal });
}

export function obtenerEstadoSlaTicket(id, signal) {
    return apiRequest(`/tickets/${id}/sla-status`, { signal });
}

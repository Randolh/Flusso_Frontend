export function getUserRole(user) {
    return String(user?.role || user?.rol || 'USER').toUpperCase();
}

export function canEditTicket(ticket, currentUser) {
    if (!currentUser || !ticket) return false;
    const isOwner = Number(ticket.usuarioSolicitanteId) === Number(currentUser.id);
    const isOpenUnassigned =
        String(ticket.estado).toUpperCase() === 'ABIERTA' && ticket.tecnicoAsignadoId == null;
    return isOwner && isOpenUnassigned;
}

export function canAssignTicket(ticket, role) {
    if (String(role).toUpperCase() !== 'ADMIN' || !ticket) return false;
    const status = String(ticket.estado).toUpperCase();
    return status === 'ABIERTA' || status === 'ASIGNADA';
}

export function canStartTicket(ticket, currentUser) {
    if (!currentUser || !ticket) return false;
    const role = getUserRole(currentUser);
    const isAssignedTech = Number(ticket.tecnicoAsignadoId) === Number(currentUser.id);
    return role === 'TECHNICIAN' && isAssignedTech && String(ticket.estado).toUpperCase() === 'ASIGNADA';
}

export function canResolveTicket(ticket, currentUser) {
    if (!currentUser || !ticket) return false;
    const role = getUserRole(currentUser);
    const isAssignedTech = Number(ticket.tecnicoAsignadoId) === Number(currentUser.id);
    return role === 'TECHNICIAN' && isAssignedTech && String(ticket.estado).toUpperCase() === 'EN_PROCESO';
}

export function canCloseTicket(ticket, currentUser) {
    if (!currentUser || !ticket) return false;
    const role = getUserRole(currentUser);
    const isOwner = Number(ticket.usuarioSolicitanteId) === Number(currentUser.id);
    return role === 'USER' && isOwner && String(ticket.estado).toUpperCase() === 'RESUELTA';
}

export function canCommentTicket(ticket, currentUser) {
    if (!currentUser || !ticket) return false;
    const status = String(ticket.estado).toUpperCase();
    if (status === 'CERRADA') return false;

    const role = getUserRole(currentUser);
    if (role === 'ADMIN') return true;
    if (role === 'TECHNICIAN') {
        return Number(ticket.tecnicoAsignadoId) === Number(currentUser.id);
    }
    if (role === 'USER') {
        return Number(ticket.usuarioSolicitanteId) === Number(currentUser.id);
    }
    return false;
}

import { loadStyle } from '../../core/dom.js';
import FormField from '../ui/FormField.js';

loadStyle(new URL('./ProfileDetails.css', import.meta.url).href);

/**
 * Datos del usuario en modo solo lectura.
 * Se dejo asi porque el backend no tiene endpoint para editar el perfil propio,
 * solo GET /api/users/me.
 */
export default function ProfileDetails({ user = {} } = {}) {
    const form = document.createElement('form');
    form.noValidate = true;
    form.addEventListener('submit', (e) => e.preventDefault());

    const grid = document.createElement('div');
    grid.className = 'profile-form-grid';

    const nameField = FormField({
        id: 'profile-name',
        label: 'Nombre completo',
        value: user.nombre || '—'
    });
    const emailField = FormField({
        id: 'profile-email',
        label: 'Correo electrónico',
        type: 'email',
        value: user.email || '—'
    });
    const roleField = FormField({
        id: 'profile-role',
        label: 'Rol asignado',
        value: String(user.rol || '—').toUpperCase(),
        hint: 'Solo un administrador puede modificar roles.'
    });
    const statusField = FormField({
        id: 'profile-status',
        label: 'Estado de cuenta',
        value: user.active ? 'Activo' : 'Inactivo'
    });

    // Igual que en el wireframe: nombre y correo en readonly, rol y estado deshabilitados
    nameField.control.readOnly = true;
    emailField.control.readOnly = true;
    roleField.control.disabled = true;
    statusField.control.disabled = true;

    grid.appendChild(nameField.group);
    grid.appendChild(emailField.group);
    grid.appendChild(roleField.group);
    grid.appendChild(statusField.group);

    form.appendChild(grid);
    return form;
}

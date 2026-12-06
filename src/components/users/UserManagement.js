
import { loadStyle } from '../../core/dom.js';
import { emitEvent } from '../../core/events.js';
import {
    listarUsuarios,
    crearUsuario,
    cambiarRolUsuario,
    cambiarEstadoUsuario
} from '../../services/userService.js';

loadStyle(new URL('./UserManagement.css', import.meta.url).href);
const ROLES = {
    USER: 'Usuario',
    TECHNICIAN: 'Técnico',
    ADMIN: 'Administrador'
};

const crearElemento = (tag, className, text = '') => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    return element;
};

const formatearFecha = fecha => {
    if (!fecha) return '—';
    const date = new Date(fecha);
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('es-GT');
};

const obtenerUsuarios = response =>
    Array.isArray(response) ? response : response?.content || [];

export default function UserManagement(signal) {
    const container = crearElemento('section', 'users-management');
    const header = crearElemento('div', 'users-management-header');
    const headerInfo = document.createElement('div');

    headerInfo.appendChild(crearElemento(
        'h2',
        'users-management-title',
    ));
    headerInfo.appendChild(crearElemento(
        'p',
        'users-management-description',
    ));

    const headerActions = crearElemento('div', 'users-header-actions');
    const total = crearElemento('span', 'users-total');
    const nuevoUsuarioBtn = crearElemento('button', 'users-create-button');
    nuevoUsuarioBtn.type = 'button';
    const nuevoUsuarioIcon = crearElemento('i', 'fa-solid fa-user-plus');
    nuevoUsuarioIcon.setAttribute('aria-hidden', 'true');
    nuevoUsuarioBtn.append(nuevoUsuarioIcon, document.createTextNode(' Nuevo usuario'));
    headerActions.append(total, nuevoUsuarioBtn);
    header.append(headerInfo, headerActions);

    const formContainer = crearElemento('div', 'users-form-container');
    const tableWrapper = crearElemento('div', 'users-table-wrapper');
    const table = crearElemento('table', 'users-table');
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');

    const columnas = [
        'Nombre',
        'Correo electrónico',
        'Rol',
        'Estado',
        'Fecha de registro',
        'Acciones'
    ];

    const headerRow = document.createElement('tr');
    columnas.forEach(text => headerRow.appendChild(crearElemento('th', '', text)));

    thead.appendChild(headerRow);
    table.append(thead, tbody);
    tableWrapper.appendChild(table);
    container.append(header, formContainer, tableWrapper);

    const mostrarMensaje = (texto, tipo = '') => {
        const toastType = tipo.includes('error') ? 'error' : 'success';
        emitEvent('toast:show', {
            message: texto,
            type: toastType
        });
    };

    const crearCelda = contenido => {
        const cell = document.createElement('td');
        if (contenido instanceof Node) {
            cell.appendChild(contenido);
        } else {
            cell.textContent = contenido ?? '—';
        }
        return cell;
    };

    const actualizarEstado = (usuario, badge, button) => {
        const activo = usuario.active;
        badge.textContent = activo ? 'Activo' : 'Inactivo';
        badge.className = `users-status users-status-${activo ? 'active' : 'inactive'}`;
        button.textContent = activo ? 'Desactivar' : 'Activar';
        button.className = `users-action-button users-${activo ? 'deactivate' : 'activate'}`;
    };

    const crearFila = usuario => {
        const row = document.createElement('tr');
        const select = document.createElement('select');
        select.className = 'users-role-select';
        select.setAttribute('aria-label', `Rol de ${usuario.nombre}`);

        Object.entries(ROLES).forEach(([value, label]) => {
            const option = crearElemento('option', '', label);
            option.value = value;
            option.selected = usuario.rol === value;
            select.appendChild(option);
        });

        const guardar = crearElemento(
            'button',
            'users-action-button users-save-role',
            'Guardar'
        );
        guardar.type = 'button';
        guardar.disabled = true;

        select.addEventListener('change', () => {
            guardar.disabled = select.value === usuario.rol;
        });

        guardar.addEventListener('click', async () => {
            guardar.disabled = true;
            guardar.textContent = 'Guardando...';

            try {
                const result = await cambiarRolUsuario(usuario.id, select.value, signal);
                if (signal?.aborted) return;
                usuario.rol = result.rol || select.value;
                select.value = usuario.rol;
                mostrarMensaje('Rol actualizado correctamente.', 'users-message-success');
            } catch (error) {
                if (signal?.aborted) return;
                select.value = usuario.rol;
                mostrarMensaje(error.message || 'No se pudo actualizar el rol.', 'users-message-error');
            } finally {
                if (!signal?.aborted) {
                    guardar.textContent = 'Guardar';
                    guardar.disabled = select.value === usuario.rol;
                }
            }
        });

        const roleCell = document.createElement('td');
        roleCell.append(select, guardar);

        const badge = crearElemento('span', 'users-status');
        const toggle = crearElemento('button', 'users-action-button');
        toggle.type = 'button';
        actualizarEstado(usuario, badge, toggle);

        toggle.addEventListener('click', async () => {
            toggle.disabled = true;
            toggle.textContent = 'Actualizando...';

            try {
                const nuevoEstado = !usuario.active;
                const result = await cambiarEstadoUsuario(usuario.id, nuevoEstado, signal);
                if (signal?.aborted) return;
                usuario.active = result.active ?? nuevoEstado;
                actualizarEstado(usuario, badge, toggle);
                mostrarMensaje('Estado actualizado correctamente.', 'users-message-success');
            } catch (error) {
                if (signal?.aborted) return;
                mostrarMensaje(error.message || 'No se pudo actualizar el estado.', 'users-message-error');
                actualizarEstado(usuario, badge, toggle);
            } finally {
                if (!signal?.aborted) toggle.disabled = false;
            }
        });

        const actionsCell = document.createElement('td');
        actionsCell.appendChild(toggle);

        row.append(
            crearCelda(usuario.nombre),
            crearCelda(usuario.email),
            roleCell,
            crearCelda(badge),
            crearCelda(formatearFecha(usuario.createdAt)),
            actionsCell
        );

        return row;
    };

    const mostrarFormulario = () => {
        if (formContainer.childElementCount) {
            formContainer.replaceChildren();
            return;
        }

        const form = crearElemento('form', 'users-create-form');
        const title = crearElemento('h3', 'users-form-title', 'Crear nuevo usuario');
        const nombre = document.createElement('input');
        nombre.type = 'text';
        nombre.name = 'nombre';
        nombre.placeholder = 'Nombre completo';
        nombre.minLength = 3;
        nombre.maxLength = 100;
        nombre.required = true;

        const email = document.createElement('input');
        email.type = 'email';
        email.name = 'email';
        email.placeholder = 'Correo electrónico';
        email.maxLength = 150;
        email.required = true;

        const password = document.createElement('input');
        password.type = 'password';
        password.name = 'password';
        password.placeholder = 'Contraseña inicial (mínimo 8 caracteres)';
        password.minLength = 8;
        password.maxLength = 72;
        password.required = true;

        const rol = document.createElement('select');
        rol.name = 'rol';
        rol.required = true;

        Object.entries(ROLES).forEach(([value, label]) => {
            const option = crearElemento('option', '', label);
            option.value = value;
            rol.appendChild(option);
        });

        const actions = crearElemento('div', 'users-form-actions');
        const cancelar = crearElemento('button', 'users-cancel-button', 'Cancelar');
        const guardar = crearElemento('button', 'users-create-button', 'Crear usuario');

        cancelar.type = 'button';
        guardar.type = 'submit';
        actions.append(cancelar, guardar);

        form.append(title, nombre, email, password, rol, actions);
        formContainer.replaceChildren(form);

        cancelar.addEventListener('click', () => formContainer.replaceChildren());

        form.addEventListener('submit', async event => {
            event.preventDefault();
            if (!form.reportValidity()) return;

            guardar.disabled = true;
            guardar.textContent = 'Creando...';

            const datos = {
                nombre: nombre.value.trim(),
                email: email.value.trim(),
                password: password.value,
                rol: rol.value
            };

            try {
                await crearUsuario(datos, signal);
                if (signal?.aborted) return;

                formContainer.replaceChildren();
                mostrarMensaje('Usuario creado correctamente.', 'users-message-success');
                await cargarUsuarios();
            } catch (error) {
                if (signal?.aborted) return;
                mostrarMensaje(error.message || 'No se pudo crear el usuario.', 'users-message-error');
                guardar.disabled = false;
                guardar.textContent = 'Crear usuario';
            }
        });
    };

    nuevoUsuarioBtn.addEventListener('click', mostrarFormulario);

    async function cargarUsuarios() {
        tbody.replaceChildren();
        const loadingRow = document.createElement('tr');
        const loadingCell = crearElemento('td', 'users-loading', 'Cargando usuarios...');
        loadingCell.colSpan = 6;
        loadingRow.appendChild(loadingCell);
        tbody.appendChild(loadingRow);

        try {
            const response = await listarUsuarios(signal);
            if (signal?.aborted) return;

            const usuarios = obtenerUsuarios(response);
            total.textContent = `${usuarios.length} usuarios`;
            tbody.replaceChildren();

            if (!usuarios.length) {
                const row = document.createElement('tr');
                const cell = crearCelda('No hay usuarios registrados.');
                cell.colSpan = 6;
                row.appendChild(cell);
                tbody.appendChild(row);
                return;
            }

            usuarios.forEach(usuario => tbody.appendChild(crearFila(usuario)));
        } catch (error) {
            if (signal?.aborted) return;
            tbody.replaceChildren();

            const row = document.createElement('tr');
            const cell = crearCelda(error.message || 'No se pudieron cargar los usuarios.');
            cell.colSpan = 6;
            row.appendChild(cell);
            tbody.appendChild(row);

            mostrarMensaje('No fue posible consultar los usuarios.', 'users-message-error');
        }
    }

    cargarUsuarios();
    return container;
}

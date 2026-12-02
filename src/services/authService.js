import { apiRequest } from '../core/api.js';
import { setToken, setSessionUser } from '../core/auth.js';

export async function login(email, password) {
    const data = await apiRequest('/auth/login', {
        method: 'POST',
        skipAuthRedirect: true,
        body: JSON.stringify({ email, password })
    });

    if (data?.token) {
        setToken(data.token);
        setSessionUser({
            id: data.id,
            nombre: data.nombre,
            email: data.email,
            role: data.rol
        });
    }
    return data;
}

export async function register({ nombre, email, password }) {
    return apiRequest('/auth/register', {
        method: 'POST',
        skipAuthRedirect: true,
        body: JSON.stringify({ nombre, email, password })
    });
}

export async function fetchCurrentUser() {
    const user = await apiRequest('/users/me', { skipAuthRedirect: false });
    const changed = setSessionUser(user);
    return { user, changed };
}

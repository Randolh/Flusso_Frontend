import { CONFIG } from '../config.js';
import { apiRequest } from '../core/api.js';
import { setToken, setSessionUser } from '../core/auth.js';

const MOCK_USERS = {
    'admin@demo.com': {
        sub: '1',
        name: 'Admin Demo',
        email: 'admin@demo.com',
        role: 'admin'
    },
    'user@demo.com': {
        sub: '2',
        name: 'Usuario Demo',
        email: 'user@demo.com',
        role: 'user'
    }
};

/**
 * Genera un JWT de prueba (sin firma real) cuando CONFIG.MOCK_AUTH es true.
 * Util para probar rutas protegidas y roles antes de conectar el backend.
 */
function createMockJwt(user) {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(
        JSON.stringify({
            ...user,
            exp: Math.floor(Date.now() / 1000) + 60 * 60 // 1 hora
        })
    );
    return `${header}.${payload}.mock-signature`;
}

export async function login(email, password) {
    if (CONFIG.MOCK_AUTH) {
        const mockUser = MOCK_USERS[email];
        if (mockUser && password === '123456') {
            const token = createMockJwt(mockUser);
            setToken(token);
            return { token };
        }
        const err = new Error('Credenciales incorrectas (usa admin@demo.com o user@demo.com / 123456)');
        err.status = 401;
        throw err;
    }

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

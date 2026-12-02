import { routes } from './routes.js';
import { router } from './core/router.js';
import { initAuth, isAuthenticated } from './core/auth.js';
import { fetchCurrentUser } from './services/authService.js';
import { initTheme } from './core/theme.js';
import { initToast } from './components/ui/Toast.js';
import { CONFIG } from './config.js';

const syncSessionUser = async () => {
    if (!CONFIG.MOCK_AUTH && isAuthenticated()) {
        try {
            const { changed } = await fetchCurrentUser();
            return changed;
        } catch {
            // Si el token expiró o fue rechazado (401), apiRequest gestiona el logout
        }
    }
    return false;
};

const initApp = async () => {
    document.title = CONFIG.APP_NAME;

    initTheme();
    initToast();
    initAuth({
        onSessionChange: async () => {
            await syncSessionUser();
            router.reload();
        }
    });

    await syncSessionUser();
    router.init(routes, document.getElementById('app'), {
        beforeNavigate: syncSessionUser
    });
};

document.addEventListener('DOMContentLoaded', initApp);

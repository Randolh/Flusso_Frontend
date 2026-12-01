import { routes } from './routes.js';
import { router } from './core/router.js';
import { initAuth } from './core/auth.js';
import { initTheme } from './core/theme.js';
import { initToast } from './components/ui/Toast.js';
import { CONFIG } from './config.js';

const initApp = () => {
    document.title = CONFIG.APP_NAME;

    initTheme();
    initToast();
    initAuth({
        onSessionChange: () => {
            router.reload();
        }
    });

    router.init(routes, document.getElementById('app'));
};

document.addEventListener('DOMContentLoaded', initApp);

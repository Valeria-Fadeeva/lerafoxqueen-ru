(() => {
    const STORAGE_KEY = 'lfq-theme';
    const root = document.documentElement;
    const buttons = document.querySelectorAll('.theme-switcher button');
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function resolveTheme(mode) {
        if (mode === 'auto') {
            return mediaQuery.matches ? 'dark' : 'light';
        }
        return mode;
    }

    function applyTheme(mode) {
        root.setAttribute('data-theme', resolveTheme(mode));
        buttons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.themeVal === mode);
        });
    }

    const savedMode = localStorage.getItem(STORAGE_KEY) || 'dark';
    applyTheme(savedMode);

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.themeVal;
            localStorage.setItem(STORAGE_KEY, mode);
            applyTheme(mode);
        });
    });

    mediaQuery.addEventListener('change', () => {
        if ((localStorage.getItem(STORAGE_KEY) || 'dark') === 'auto') {
            applyTheme('auto');
        }
    });
})();

// Apply the saved theme before rendering and share it with the original quiz.
try {
    const savedTheme = localStorage.getItem('tema');
    if (savedTheme === 'light' || savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
} catch (error) {}
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-label');
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    if (!button || !label) return;
    const isDark = () => {
        const forced = document.documentElement.getAttribute('data-theme');
        return forced ? forced === 'dark' : system.matches;
    };
    const update = () => { label.textContent = isDark() ? 'Mode clar' : 'Mode fosc'; };
    button.addEventListener('click', () => {
        const theme = isDark() ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        try { localStorage.setItem('tema', theme); } catch (error) {}
        update();
    });
    if (system.addEventListener) system.addEventListener('change', update);
    update();
});

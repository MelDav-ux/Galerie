document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById('theme-toggle');

    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');

        // Changer l’emoji selon le thème
        if (document.body.classList.contains('dark-theme')) {
            btn.textContent = '☀️';
        } else {
            btn.textContent = '🌙';
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
    setupLogoutHandler();
});

function updateNavbar() {
    const loginNav = document.getElementById('loginNav');
    const userNav = document.getElementById('userNav');
    const favoritesNav = document.getElementById('favoritesNav');

    if (isAuthenticated()) {
        if (loginNav) loginNav.style.display = 'none';
        if (userNav) userNav.style.display = 'block';
        if (favoritesNav) favoritesNav.style.display = 'block';
    } else {
        if (loginNav) loginNav.style.display = 'block';
        if (userNav) userNav.style.display = 'none';
        if (favoritesNav) favoritesNav.style.display = 'none';
    }
}

function setupLogoutHandler() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            clearAuth();
            window.location.href = '/frontend/index.html';
        });
    }
}

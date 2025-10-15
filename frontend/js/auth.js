function saveToken(token, userId) {
    localStorage.setItem('token', token);
    localStorage.setItem('userId', userId);
}

function getToken() {
    return localStorage.getItem('token');
}

function getUserId() {
    return localStorage.getItem('userId');
}

function clearAuth() {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
}

function isAuthenticated() {
    return !!getToken();
}

async function register(email, password) {
    const response = await fetch(`${API_BASE}/user/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Registration failed');
    }

    return await response.json();
}

async function login(email, password) {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch(`${API_BASE}/user/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Login failed');
    }

    const data = await response.json();
    saveToken(data.access_token, data.user_id);
    return data;
}

function logout() {
    clearAuth();
    window.location.href = '/index.html';
}

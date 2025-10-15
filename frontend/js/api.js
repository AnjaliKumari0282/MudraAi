const API_BASE = "http://localhost:8000/api/v1";

async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token && !options.skipAuth) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.detail || errorData.message || `Request failed with status ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('API Request Error:', error);
        throw error;
    }
}

async function predictMudra(imageFile) {
    const formData = new FormData();
    formData.append('file', imageFile);

    const token = localStorage.getItem('token');
    const headers = {};
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}/predict`, {
        method: 'POST',
        headers,
        body: formData
    });

    if (!response.ok) {
        throw new Error('Prediction failed');
    }

    return await response.json();
}

async function getTodaysQuiz() {
    return await apiRequest('/quiz/today', { method: 'GET', skipAuth: true });
}

async function submitQuizAnswer(questionId, answer) {
    return await apiRequest('/quiz/answer', {
        method: 'POST',
        body: JSON.stringify({
            question_id: questionId,
            user_answer: answer
        })
    });
}

async function getFavorites(userId) {
    return await apiRequest(`/user/favorites/${userId}`, { method: 'GET' });
}

async function addFavorite(mudraName, description) {
    const userId = localStorage.getItem('userId');
    return await apiRequest('/user/favorites', {
        method: 'POST',
        body: JSON.stringify({
            user_id: userId,
            mudra_name: mudraName,
            description: description
        })
    });
}

async function removeFavorite(favoriteId) {
    return await apiRequest(`/user/favorites/${favoriteId}`, {
        method: 'DELETE'
    });
}

async function chatWithGemini(query) {
    return await apiRequest('/chat/mudra', {
        method: 'POST',
        body: JSON.stringify({ query }),
        skipAuth: true
    });
}

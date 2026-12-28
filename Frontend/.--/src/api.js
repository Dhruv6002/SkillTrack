const TOKEN_KEY = 'skilltrack-token';

function getApiBaseUrl() {
    const configuredUrl = import.meta.env.VITE_API_URL?.trim();
    const value = configuredUrl || (import.meta.env.DEV ? 'http://localhost:5000' : '');

    if (!value) {
        throw new Error('The production API URL has not been configured.');
    }

    let url;
    try {
        url = new URL(value);
    } catch {
        throw new Error('The configured API URL is invalid.');
    }

    if (import.meta.env.PROD && url.protocol !== 'https:') {
        throw new Error('The production API URL must use HTTPS.');
    }

    return `${url.origin}/api`;
}

export function getAuthToken() {
    return sessionStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token) {
    sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearAuthToken() {
    sessionStorage.removeItem(TOKEN_KEY);
}

export async function apiRequest(path, { method = 'GET', body } = {}) {
    const headers = new Headers();
    const token = getAuthToken();

    if (body !== undefined) {
        headers.set('Content-Type', 'application/json');
    }
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(`${getApiBaseUrl()}${path}`, {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
    });

    let data = null;
    if (response.status !== 204) {
        const responseText = await response.text();
        if (responseText) {
            try {
                data = JSON.parse(responseText);
            } catch {
                throw new Error('The API returned an invalid response.');
            }
        }
    }

    if (!response.ok) {
        if (response.status === 401 && token) {
            clearAuthToken();
            window.dispatchEvent(new Event('skilltrack:unauthorized'));
        }
        const error = new Error(data?.message || `Request failed (${response.status}).`);
        error.status = response.status;
        throw error;
    }

    return data;
}

export function registerAccount(details) {
    return apiRequest('/auth/register', { method: 'POST', body: details });
}

export function loginAccount(credentials) {
    return apiRequest('/auth/login', { method: 'POST', body: credentials });
}

export function getCurrentUser() {
    return apiRequest('/users/me');
}

export function getSkills() {
    return apiRequest('/skills');
}

export function createSkill(skill) {
    return apiRequest('/skills', { method: 'POST', body: skill });
}

export function getGoals() {
    return apiRequest('/goals');
}

export function createGoal(goal) {
    return apiRequest('/goals', { method: 'POST', body: goal });
}

export function updateGoal(id, updates) {
    return apiRequest(`/goals/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: updates,
    });
}

export function deleteGoal(id) {
    return apiRequest(`/goals/${encodeURIComponent(id)}`, { method: 'DELETE' });
}

// src/services/authUtil.js
// small helper to decode JWT payload (not validation) and get username
export function getUsernameFromToken() {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
        const payloadBase64 = token.split('.')[1];
        const payloadJson = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
        const payload = JSON.parse(decodeURIComponent(escape(payloadJson)));
        return payload.sub || payload.username || null; // sub or username depending on backend
    } catch (e) {
        console.error('Failed to parse token', e);
        return null;
    }
}

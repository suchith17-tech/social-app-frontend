import api from './api';

// NOTE: backend GET /api/posts/{id}/likes returns a number (count)
export const likePost = (postId) => api.post(`/api/posts/${postId}/like`);
export const unlikePost = (postId) => api.delete(`/api/posts/${postId}/like`);
export const getLikesCount = (postId) => api.get(`/api/posts/${postId}/likes`);

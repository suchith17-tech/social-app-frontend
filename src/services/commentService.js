import api from './api';

export const getComments = (postId) => api.get(`/api/posts/${postId}/comments`);
export const addComment = (postId, payload) => api.post(`/api/posts/${postId}/comments`, payload);
export const updateComment = (postId, commentId, payload) =>
    api.put(`/api/posts/${postId}/comments/${commentId}`, payload);
export const deleteComment = (postId, commentId) =>
    api.delete(`/api/posts/${postId}/comments/${commentId}`);

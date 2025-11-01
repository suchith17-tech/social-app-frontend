import api from './api';

// 🧩 POSTS
export const getAllPosts = () => api.get('/api/posts');
export const getOnePost = (id) => api.get(`/api/posts/${id}`);
export const createPost = (payload) => api.post('/api/posts', payload);
export const updatePost = (id, payload) => api.put(`/api/posts/${id}`, payload);
export const deletePost = (id) => api.delete(`/api/posts/${id}`);
export const getByUser = (userId) => api.get(`/api/posts/user/${userId}`);
export const getFeed = () => api.get('/api/feed');

// 🧩 LIKES
export const likePost = (id) => api.post(`/api/posts/${id}/like`);
export const unlikePost = (id) => api.delete(`/api/posts/${id}/like`);
export const getLikesCount = (id) => api.get(`/api/posts/${id}/likes`);

// 🧩 COMMENTS
export const getComments = (postId) => api.get(`/api/posts/${postId}/comments`);
export const addComment = (postId, payload) => api.post(`/api/posts/${postId}/comments`, payload);
export const updateComment = (postId, commentId, payload) =>
    api.put(`/api/posts/${postId}/comments/${commentId}`, payload);
export const deleteComment = (postId, commentId) =>
    api.delete(`/api/posts/${postId}/comments/${commentId}`);

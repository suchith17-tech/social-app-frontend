// src/services/followService.js
import api from './api';

// ✅ All routes updated to match your backend FollowController
// (Base path: /api/follow)

// Follow a user
export const followUser = (userId) => api.post(`/api/follow/${userId}`);

// Unfollow a user
export const unfollowUser = (userId) => api.delete(`/api/follow/${userId}`);

// Get followers of a user
export const getFollowers = (userId) => api.get(`/api/follow/${userId}/followers`);

// Get following of a user
export const getFollowing = (userId) => api.get(`/api/follow/${userId}/following`);

// Optional: Fetch personalized feed (backend uses follow relationships)
export const getFeed = () => api.get('/api/feed');

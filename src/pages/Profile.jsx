// src/pages/Profile.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getByUser } from '../services/postsService';
import { getFollowers, getFollowing, followUser, unfollowUser } from '../services/followService';
import { getUsernameFromToken } from '../services/authUtil';
import { toast } from 'react-toastify';
import api from '../services/api'; // ✅ added for fetching user profile

export default function Profile() {
    const { userId } = useParams(); // route: /users/:userId
    const [posts, setPosts] = useState([]);
    const [followers, setFollowers] = useState([]);
    const [following, setFollowing] = useState([]);
    const [profile, setProfile] = useState(null); // ✅ added for name/bio
    const [isFollowing, setIsFollowing] = useState(false);
    const [loading, setLoading] = useState(true);

    const currentUsername = getUsernameFromToken();

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                // ✅ Fetch posts, followers, following, and user info together
                const [postsRes, followersRes, followingRes, profileRes] = await Promise.all([
                    getByUser(userId),
                    getFollowers(userId),
                    getFollowing(userId),
                    api.get(`/api/users/${userId}`)
                ]);

                setPosts(postsRes.data || []);
                setFollowers(Array.isArray(followersRes.data) ? followersRes.data : []);
                setFollowing(Array.isArray(followingRes.data) ? followingRes.data : []);
                setProfile(profileRes.data || null);

                // determine if current user is in followers list
                const currentlyFollowing = followersRes.data?.some(
                    (u) => (u.username || u.userName) === currentUsername
                );
                setIsFollowing(!!currentlyFollowing);
            } catch (err) {
                console.error('Failed to load profile', err);
                toast.error('Failed to load profile');
            } finally {
                setLoading(false);
            }
        })();
    }, [userId]);

    const handleFollow = async () => {
        try {
            await followUser(userId);
            // optimistic update
            setFollowers((prev) => [...(prev || []), { username: currentUsername }]);
            setIsFollowing(true);
            toast.success('Followed successfully');
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data || 'Follow failed');
        }
    };

    const handleUnfollow = async () => {
        try {
            await unfollowUser(userId);
            setFollowers((prev) => (prev || []).filter((u) => u.username !== currentUsername));
            setIsFollowing(false);
            toast.info('Unfollowed successfully');
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data || 'Unfollow failed');
        }
    };

    // ✅ Spinner while loading
    if (loading)
        return (
            <div className="text-center my-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );

    return (
        <div className="container mt-4">
            {/* ✅ Profile Header with Name and Bio */}
            <div className="mb-3">
                <h3 className="fw-semibold mb-1">{profile?.name || `User ${userId}`}</h3>
                {profile?.bio && <p className="text-muted mb-2">{profile.bio}</p>}
            </div>

            <div className="d-flex align-items-center mb-3">
                {currentUsername !== undefined && (
                    <>
                        {isFollowing ? (
                            <button className="btn btn-outline-danger me-2" onClick={handleUnfollow}>
                                Unfollow
                            </button>
                        ) : (
                            <button className="btn btn-primary me-2" onClick={handleFollow}>
                                Follow
                            </button>
                        )}
                    </>
                )}
            </div>

            <div className="mb-3">
                <Link className="me-3" to={`/users/${userId}/followers`}>
                    Followers ({followers.length})
                </Link>
                <Link to={`/users/${userId}/following`}>Following ({following.length})</Link>
            </div>

            <h5>Posts</h5>
            {posts.length === 0 ? (
                <div className="alert alert-secondary">No posts yet.</div>
            ) : (
                posts.map((p) => (
                    <div className="card mb-3" key={p.id}>
                        <div className="card-body">
                            <h6 className="card-subtitle mb-2 text-muted">{p.username}</h6>
                            <p className="card-text">{p.content}</p>
                            <small className="text-muted">
                                {new Date(p.createdAt).toLocaleString()}
                            </small>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}

import React, { useEffect, useState } from 'react';
import {
    getFeed,
    createPost,
    updatePost,
    deletePost,
    likePost,
    unlikePost,
    getLikesCount,
    getComments,
    addComment,
    deleteComment
} from '../services/postsService';

export default function Feed() {
    const [posts, setPosts] = useState([]);
    const [likesCount, setLikesCount] = useState({});
    const [commentsMap, setCommentsMap] = useState({});
    const [newCommentText, setNewCommentText] = useState({});
    const [newPost, setNewPost] = useState('');
    const [editingPostId, setEditingPostId] = useState(null);
    const [editText, setEditText] = useState('');

    const token = localStorage.getItem('token');
    let currentUsername = null;
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            currentUsername = payload.sub || payload.username;
        } catch {}
    }

    // Load feed + likes + comments
    useEffect(() => {
        loadFeed();
    }, []);

    const loadFeed = async () => {
        try {
            const res = await getFeed();
            const data = res.data || [];
            setPosts(data);

            // For each post, load likes and comments
            for (const p of data) {
                try {
                    const l = await getLikesCount(p.id);
                    setLikesCount(prev => ({ ...prev, [p.id]: l.data || 0 }));
                    const c = await getComments(p.id);
                    setCommentsMap(prev => ({ ...prev, [p.id]: c.data || [] }));
                } catch {}
            }
        } catch {
            alert('Failed to load feed');
        }
    };

    // 🟢 Create post
    const handleCreatePost = async () => {
        if (!newPost.trim()) return;
        try {
            await createPost({ content: newPost });
            setNewPost('');
            await loadFeed();
        } catch {
            alert('Failed to create post');
        }
    };

    // 🟠 Edit post
    const handleEdit = (postId, content) => {
        setEditingPostId(postId);
        setEditText(content);
    };

    const handleUpdatePost = async (postId) => {
        if (!editText.trim()) return;
        try {
            await updatePost(postId, { content: editText });
            setEditingPostId(null);
            await loadFeed();
        } catch {
            alert('Failed to update post');
        }
    };

    // 🔴 Delete post
    const handleDeletePost = async (postId) => {
        if (!window.confirm('Delete this post?')) return;
        try {
            await deletePost(postId);
            setPosts(posts.filter(p => p.id !== postId));
        } catch {
            alert('Failed to delete post');
        }
    };

    // 💙 Like / Unlike
    const handleLike = async (postId) => {
        try {
            await likePost(postId);
            setLikesCount(prev => ({ ...prev, [postId]: (prev[postId] || 0) + 1 }));
        } catch {
            alert('Like failed');
        }
    };

    const handleUnlike = async (postId) => {
        try {
            await unlikePost(postId);
            setLikesCount(prev => ({ ...prev, [postId]: Math.max((prev[postId] || 1) - 1, 0) }));
        } catch {
            alert('Unlike failed');
        }
    };

    // 💬 Add comment
    const handleAddComment = async (postId) => {
        const text = (newCommentText[postId] || '').trim();
        if (!text) return;
        try {
            await addComment(postId, { content: text });
            const cm = await getComments(postId);
            setCommentsMap(prev => ({ ...prev, [postId]: cm.data }));
            setNewCommentText(prev => ({ ...prev, [postId]: '' }));
        } catch {
            alert('Failed to add comment');
        }
    };

    // 🗑️ Delete comment
    const handleDeleteComment = async (postId, commentId) => {
        if (!window.confirm('Delete this comment?')) return;
        try {
            await deleteComment(postId, commentId);
            const cm = await getComments(postId);
            setCommentsMap(prev => ({ ...prev, [postId]: cm.data }));
        } catch {
            alert('Failed to delete comment');
        }
    };

    return (
        <div className="container mt-4">
            <h2>Your Feed</h2>

            {/* CREATE POST */}
            {token && (
                <div className="card mb-4">
                    <div className="card-body">
            <textarea
                className="form-control mb-2"
                placeholder="What's on your mind?"
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
            />
                        <button className="btn btn-primary" onClick={handleCreatePost}>Post</button>
                    </div>
                </div>
            )}

            {posts.length === 0 && <div className="alert alert-secondary">No posts yet.</div>}

            {posts.map(p => (
                <div className="card mb-3" key={p.id}>
                    <div className="card-body">
                        <h6 className="text-muted">{p.username}</h6>

                        {/* EDIT MODE */}
                        {editingPostId === p.id ? (
                            <>
                <textarea
                    className="form-control mb-2"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                />
                                <button className="btn btn-sm btn-success me-2" onClick={() => handleUpdatePost(p.id)}>Save</button>
                                <button className="btn btn-sm btn-secondary" onClick={() => setEditingPostId(null)}>Cancel</button>
                            </>
                        ) : (
                            <>
                                <p>{p.content}</p>
                                <small className="text-muted">{new Date(p.createdAt).toLocaleString()}</small>
                            </>
                        )}

                        {/* OWNER OPTIONS */}
                        {p.username === currentUsername && editingPostId !== p.id && (
                            <div className="mt-2">
                                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(p.id, p.content)}>Edit</button>
                                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeletePost(p.id)}>Delete</button>
                            </div>
                        )}

                        {/* LIKES */}
                        <div className="mt-3 d-flex align-items-center">
                            <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleLike(p.id)}>Like</button>
                            <button className="btn btn-sm btn-outline-secondary me-3" onClick={() => handleUnlike(p.id)}>Unlike</button>
                            <span>{likesCount[p.id] ?? 0} likes</span>
                        </div>

                        {/* COMMENTS */}
                        <div className="mt-3">
                            <div className="input-group mb-2">
                                <input
                                    className="form-control form-control-sm"
                                    placeholder="Write a comment..."
                                    value={newCommentText[p.id] || ''}
                                    onChange={(e) => setNewCommentText(prev => ({ ...prev, [p.id]: e.target.value }))}
                                />
                                <button className="btn btn-sm btn-success" onClick={() => handleAddComment(p.id)}>Post</button>
                            </div>

                            <div>
                                {(commentsMap[p.id] || []).map(c => (
                                    <div key={c.id} className="border rounded p-2 mb-1">
                                        <div className="small text-muted">
                                            {c.username} • {new Date(c.createdAt).toLocaleString()}
                                        </div>
                                        <div>{c.content}</div>
                                        {c.username === currentUsername && (
                                            <button
                                                className="btn btn-sm btn-outline-danger btn-sm float-end"
                                                onClick={() => handleDeleteComment(p.id, c.id)}
                                            >
                                                x
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
}

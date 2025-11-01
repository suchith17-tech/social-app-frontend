import React, { useState } from 'react';
import { createPost } from '../services/postsService';

export default function PostForm({ onPostCreated }) {
    const [content, setContent] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        try {
            await createPost({ content });
            setContent('');
            onPostCreated(); // refresh feed after posting
        } catch (err) {
            alert('Failed to create post');
            console.error(err);
        }
    };

    return (
        <form onSubmit={submit} className="mb-4">
            <div className="mb-3">
        <textarea
            className="form-control"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="3"
            required
        />
            </div>
            <button className="btn btn-primary" type="submit">
                Post
            </button>
        </form>
    );
}

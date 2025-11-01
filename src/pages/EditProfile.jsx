// src/pages/EditProfile.jsx
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function EditProfile() {
    const [name, setName] = useState('');
    const [bio, setBio] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Prefill from /api/users/me if available
    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const res = await api.get('/api/users/me');
                const data = res.data;
                setName(data.name || '');
                setBio(data.bio || '');
            } catch (err) {
                // If /api/users/me doesn't exist or fails, it's fine — user can still type.
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await api.put('/api/users/me', { name, bio });
            toast.success('Profile updated');
            // Optionally redirect to current user's profile page
            // If you stored user id in localStorage earlier, you may use it:
            const myId = localStorage.getItem('userId');
            if (myId) {
                navigate(`/users/${myId}`);
            } else {
                // otherwise go to feed
                navigate('/feed');
            }
        } catch (err) {
            console.error(err);
            toast.error('Update failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4" style={{ maxWidth: 600 }}>
            <h3 className="fw-semibold mb-3">Edit Profile</h3>

            {loading ? (
                <div className="text-center my-4">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSave}>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input className="form-control" value={name}
                               onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Bio</label>
                        <textarea className="form-control" value={bio}
                                  onChange={(e) => setBio(e.target.value)} />
                    </div>
                    <button className="btn btn-primary w-100" type="submit">Save</button>
                </form>
            )}
        </div>
    );
}

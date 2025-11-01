import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getFollowing } from '../services/followService';
import { toast } from 'react-toastify'; // ✅ added

export default function Following() {
    const { userId } = useParams();
    const [following, setFollowing] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                const res = await getFollowing(userId);
                setFollowing(Array.isArray(res.data) ? res.data : []);
            } catch (err) {
                console.error(err);
                toast.error('Failed to load following'); // ✅ replaced alert
            } finally {
                setLoading(false);
            }
        })();
    }, [userId]);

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
            <h3 className="fw-semibold mb-3">Following</h3>
            {following.length === 0 ? (
                <div className="alert alert-secondary">Not following anyone</div>
            ) : (
                <ul className="list-group">
                    {following.map(u => (
                        <li className="list-group-item" key={u.id}>
                            <Link to={`/users/${u.id}`}>{u.username}</Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

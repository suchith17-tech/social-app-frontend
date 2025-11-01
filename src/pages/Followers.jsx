import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getFollowers } from '../services/followService';
import { toast } from 'react-toastify'; // ✅ added

export default function Followers() {
    const { userId } = useParams();
    const [followers, setFollowers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                const res = await getFollowers(userId);
                setFollowers(Array.isArray(res.data) ? res.data : []);
            } catch (err) {
                console.error(err);
                toast.error('Failed to load followers'); // ✅ replaced alert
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
            <h3 className="fw-semibold mb-3">Followers</h3>
            {followers.length === 0 ? (
                <div className="alert alert-secondary">No followers</div>
            ) : (
                <ul className="list-group">
                    {followers.map(u => (
                        <li className="list-group-item" key={u.id}>
                            <Link to={`/users/${u.id}`}>{u.username}</Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

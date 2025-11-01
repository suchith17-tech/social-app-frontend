import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await login({ username, password });
            const token = res.data.token; // backend returns { token: "..." }

            // ✅ Store both token and username
            localStorage.setItem('token', token);
            localStorage.setItem('username', username);

            alert('Login successful!');
            navigate('/feed');
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div style={{ maxWidth: 480, margin: 'auto', marginTop: '2rem' }}>
            <h2>Login</h2>
            <form onSubmit={submit}>
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                        className="form-control"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button className="btn btn-primary w-100" type="submit">
                    Login
                </button>
            </form>
        </div>
    );
}

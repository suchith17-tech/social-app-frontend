// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Feed from './pages/Feed';
import Login from './pages/Login';
import Register from './pages/Register';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';

// 🧩 Import the Follow System pages
import Profile from './pages/Profile';
import Followers from './pages/Followers';
import Following from './pages/Following';

// 🧩 Import Edit Profile page
import EditProfile from './pages/EditProfile';

export default function App() {
    return (
        <>
            <NavBar />
            <div className="container mt-4">
                <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected routes */}
                    <Route
                        path="/feed"
                        element={
                            <ProtectedRoute>
                                <Feed />
                            </ProtectedRoute>
                        }
                    />

                    {/* 🧭 Follow system routes */}
                    <Route path="/users/:userId" element={<Profile />} />
                    <Route path="/users/:userId/followers" element={<Followers />} />
                    <Route path="/users/:userId/following" element={<Following />} />

                    {/* ✏️ Edit Profile route (protected) */}
                    <Route
                        path="/edit-profile"
                        element={
                            <ProtectedRoute>
                                <EditProfile />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </div>
        </>
    );
}

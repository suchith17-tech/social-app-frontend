import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// 🧩 Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';

// 🧩 Toastify imports
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// 🧩 Render App + Toast container
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
            {/* ✅ Toast container handles all pop-up messages */}
            <ToastContainer position="top-right" autoClose={2000} />
        </BrowserRouter>
    </React.StrictMode>
);

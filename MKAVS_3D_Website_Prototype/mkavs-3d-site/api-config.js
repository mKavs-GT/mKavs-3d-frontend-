/**
 * Frontend -> Backend API Configuration
 *
 * When deploying the frontend and backend as separate repositories:
 * Set window.MKAVS_API_BASE to your deployed backend URL (no trailing slash needed).
 *
 * Example:
 *   window.MKAVS_API_BASE = 'https://mkavs-backend.onrender.com';
 *
 * On localhost / 127.0.0.1, leave this empty ('') and contact-form.js
 * automatically connects to http://localhost:4000.
 */
window.MKAVS_API_BASE = window.MKAVS_API_BASE || '';

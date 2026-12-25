/**
 * Frontend -> Backend API Configuration
 *
 * - localhost / 127.0.0.1: local dev backend (http://localhost:4000)
 * - mkavs.com / www.mkavs.com: custom API domain (https://api.mkavs.com)
 * - test.mkavs.com / *.vercel.app: Render service URL directly
 */
const __mkavsHost = location.hostname;
const __mkavsIsLocal = __mkavsHost === 'localhost' || __mkavsHost === '127.0.0.1';
const __mkavsIsProd = __mkavsHost === 'mkavs.com' || __mkavsHost === 'www.mkavs.com';

window.MKAVS_API_BASE =
  window.MKAVS_API_BASE ||
  (__mkavsIsLocal
    ? 'http://localhost:4000'
    : __mkavsIsProd
      ? 'https://api.mkavs.com'
      : 'https://mkavs-3d-site-backend.onrender.com');

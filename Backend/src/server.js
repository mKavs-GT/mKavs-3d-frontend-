import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import leadsRouter from './routes/leads.js';
import newsletterRouter from './routes/newsletter.js';
import studioRouter from './routes/studio.js';

const app = express();

// Trust reverse proxy headers (Render, Railway, Fly, Cloudflare, Nginx)
app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin/server-to-server/curl requests with no Origin header.
      if (!origin) return callback(null, true);
      if (env.corsOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`Origin not allowed by CORS: ${origin}`));
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  })
);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, env: env.nodeEnv });
});

app.use('/api/leads', leadsRouter);
app.use('/api/newsletter', newsletterRouter);
app.use('/api/studio', studioRouter);

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

// Centralized error handler
app.use((err, _req, res, _next) => {
  if (err?.message?.startsWith('Origin not allowed by CORS')) {
    return res.status(403).json({ error: 'Forbidden origin.' });
  }
  console.error('[server] Unhandled error:', err);
  return res.status(500).json({ error: 'Something went wrong. Please try again shortly.' });
});

app.listen(env.port, () => {
  console.log(`mKavs 3D Backend running on http://localhost:${env.port}`);
});

import 'dotenv/config';

const rawOrigins = process.env.CORS_ORIGIN || 'http://localhost:8000,http://127.0.0.1:8000,http://localhost:5173';

export const env = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigins: rawOrigins
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean),
  databaseUrl: process.env.DATABASE_URL || '',
  resendApiKey: process.env.RESEND_API_KEY || '',
  notifyEmailTo: process.env.NOTIFY_EMAIL_TO || '',
  notifyEmailFrom: process.env.NOTIFY_EMAIL_FROM || 'mKavs Website <onboarding@resend.dev>',
  discordWebhookUrl: process.env.DISCORD_WEBHOOK_URL || '',
};

if (env.nodeEnv === 'production' && !env.databaseUrl) {
  throw new Error('DATABASE_URL is required in production.');
}
if (!env.databaseUrl || env.databaseUrl.includes('USER:PASSWORD@HOST')) {
  console.warn('[env] DATABASE_URL is not configured with a real PostgreSQL URL yet.');
}

import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { prisma } from '../db.js';
import { newsletterSchema } from '../schemas.js';

const router = Router();

const newsletterLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many signup attempts. Please try again shortly.' },
});

router.post('/', newsletterLimiter, async (req, res, next) => {
  try {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please enter a valid email address.',
      });
    }

    const { email, website } = parsed.data;

    // Honeypot check
    if (website && website.trim().length > 0) {
      return res.status(201).json({ ok: true, alreadySubscribed: false });
    }

    const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } });
    if (existing) {
      if (existing.status !== 'active') {
        await prisma.newsletterSubscriber.update({
          where: { email },
          data: { status: 'active' },
        });
        return res.status(200).json({ ok: true, alreadySubscribed: false });
      }
      return res.status(200).json({ ok: true, alreadySubscribed: true });
    }

    await prisma.newsletterSubscriber.create({
      data: { email, status: 'active' },
    });

    return res.status(201).json({ ok: true, alreadySubscribed: false });
  } catch (err) {
    next(err);
  }
});

export default router;

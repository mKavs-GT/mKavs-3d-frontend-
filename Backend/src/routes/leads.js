import crypto from 'node:crypto';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { prisma } from '../db.js';
import { leadSchema } from '../schemas.js';
import { notifyNewLead } from '../services/notify.js';

const router = Router();

const leadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a few minutes and try again.' },
});

function generateRefCode() {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `MK-${year}-${suffix}`;
}

router.post('/', leadLimiter, async (req, res, next) => {
  try {
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Please check the form fields and try again.',
        issues: parsed.error.issues,
      });
    }

    const data = parsed.data;

    // Honeypot check — silently accept bot submissions without storing or alerting.
    if (data.website && data.website.trim().length > 0) {
      return res.status(201).json({
        id: generateRefCode(),
        mode: data.mode,
        submittedAt: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      });
    }

    const lead = await prisma.lead.create({
      data: {
        refCode: generateRefCode(),
        mode: data.mode,
        name: data.name,
        company: data.company || null,
        email: data.email,
        phone: data.phone || null,
        hasDiscord: data.hasDiscord ? data.hasDiscord === 'Yes' : null,
        projectType: data.projectType || null,
        budgetTier: data.budgetTier || null,
        timeline: data.timeline || null,
        referral: data.referral || null,
        description: data.description || 'General enquiry from 3D website.',
      },
    });

    if (data.subscribeUpdates) {
      await prisma.newsletterSubscriber.upsert({
        where: { email: data.email },
        update: { status: 'active' },
        create: { email: data.email, status: 'active' },
      });
    }

    // Non-blocking notification (email / Discord)
    notifyNewLead(lead).catch((err) => console.error('[leads] notify error:', err));

    return res.status(201).json({
      id: lead.refCode,
      mode: lead.mode,
      submittedAt: lead.createdAt.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
  } catch (err) {
    next(err);
  }
});

export default router;

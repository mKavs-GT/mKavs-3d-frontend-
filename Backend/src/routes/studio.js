import { Router } from 'express';
import { prisma } from '../db.js';

const router = Router();

router.get('/availability', async (_req, res, next) => {
  try {
    const config = await prisma.studioConfig.findUnique({ where: { id: 1 } });
    return res.json({
      monthlyCapacity: config?.monthlyCapacity ?? 4,
      slotsRemaining: config?.slotsRemaining ?? 2,
    });
  } catch (err) {
    next(err);
  }
});

export default router;

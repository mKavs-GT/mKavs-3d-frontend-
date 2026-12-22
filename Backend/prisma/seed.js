import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.studioConfig.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      monthlyCapacity: 4,
      slotsRemaining: 2,
    },
  });
  console.log('Seeded StudioConfig (id: 1 -> 2 of 4 slots remaining).');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

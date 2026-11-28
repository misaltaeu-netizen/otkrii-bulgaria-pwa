import { PrismaClient } from '@prisma/client';
import { upsertCatalog } from '../lib/catalog';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding canonical catalog (upsert + prune)...');
  const result = await upsertCatalog(prisma);
  console.log(
    `Seed completed: ${result.created} created, ${result.updated} updated, ${result.pruned} removed, catalog total ${result.total}`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

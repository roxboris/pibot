import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const categories = [
    { name: 'Landscapes', description: 'Beautiful landscape photography', sortOrder: 1 },
    { name: 'Portraits', description: 'Professional portrait shots', sortOrder: 2 },
    { name: 'Nature', description: 'Wildlife and nature', sortOrder: 3 },
    { name: 'Urban', description: 'City and street photography', sortOrder: 4 }
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.name.toLowerCase() },
      update: {},
      create: {
        ...cat,
        slug: cat.name.toLowerCase(),
        isActive: true
      }
    });
  }

  console.log('✅ Categories created');
  console.log('✅ Seed completed');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

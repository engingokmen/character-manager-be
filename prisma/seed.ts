import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding started...');

  const statuses = ['ALIVE', 'DEAD', 'UNKNOWN'];
  const genders = ['MALE', 'FEMALE', 'UNKNOWN'];

  const characters = Array.from({ length: 50 }).map(() => ({
    name: faker.person.fullName(),
    image: faker.image.avatar(),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    gender: genders[Math.floor(Math.random() * genders.length)],
    description: faker.lorem.paragraph(),
  }));

  for (const char of characters) {
    await prisma.character.create({
      data: char,
    });
  }

  console.log('Seeding completed. Inserted 50 characters.');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

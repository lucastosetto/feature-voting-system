import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: 'file:./test.db'
    }
  }
});

beforeEach(async () => {
  // Clean up database before each test
  await prisma.feature.deleteMany();
});

afterAll(async () => {
  // Clean up and disconnect
  await prisma.feature.deleteMany();
  await prisma.$disconnect();
});
import 'dotenv/config';
import bcrypt from 'bcrypt';
import { prisma } from '../config/prisma.js';
import { UserRole } from '../generated/prisma/client.js';

/**
 * Seed script to create an initial ADMIN user.
 * Reads ADMIN_EMAIL and ADMIN_PASSWORD from environment variables.
 * Does NOT allow creating an admin via public API.
 */
async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in the environment');
    process.exit(1);
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin user with email ${email} already exists (id: ${existing.id})`);
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  const admin = await prisma.user.create({
    data: {
      name: 'Admin',
      email,
      password: hashed,
      role: UserRole.ADMIN,
    },
  });
  console.log(`Created admin user with id ${admin.id}`);
}

main()
  .catch((e) => {
    console.error('Error creating admin:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

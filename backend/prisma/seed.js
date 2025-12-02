import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Sembrando datos iniciales...');

  // Crear usuario admin
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@pcbuilds.com' },
    update: {},
    create: {
      email: 'admin@pcbuilds.com',
      password: 'admin123', // En producción: usar bcrypt
      name: 'Administrador',
      role: 'admin',
      token: 'admin-token-secret-key-123',
      active: true,
    },
  });

  console.log('✅ Usuario admin creado/actualizado:', adminUser.email);
  console.log('Token:', adminUser.token);
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

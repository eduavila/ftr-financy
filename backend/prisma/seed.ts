import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const hashPassword = async (plainPassword: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(plainPassword, salt)
}

async function main() {

  // Verificar se o usuário admin já existe
  const existingAdmin = await prisma.user.findUnique({
    where: {
      email: 'admin@financy',
    },
  })

  if (!existingAdmin) {
    const hashedPassword = await hashPassword('admin123')

    await prisma.user.create({
      data: {
        name: 'Administrador',
        email: 'admin@financy',
        password: hashedPassword
      },
    })

    console.log('Seed concluído!')
  }
}

main()
  .catch((e) => {
    console.error('Erro ao executar seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create sample users
  console.log('Creating users...')
  await prisma.user.upsert({
  where: { email: 'admin@crocknestclub.com' },
    update: {},
    create: {
  email: 'admin@crocknestclub.com',
      name: 'Admin User',
      password: await hash('admin123', 12),
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  })

  const customerUser = await prisma.user.upsert({
  where: { email: 'customer@crocknestclub.com' },
    update: {},
    create: {
  email: 'customer@crocknestclub.com',
      name: 'John Customer',
      password: await hash('customer123', 12),
      role: 'USER',
      emailVerified: new Date(),
    },
  })

  console.log('✅ Users created')

  // Create categories
  console.log('Creating categories...')
  const shampooCategory = await prisma.category.upsert({
    where: { slug: 'shampoo' },
    update: {},
    create: {
      name: 'Shampoo',
      description: 'Professional hair care shampoos for all hair types',
      slug: 'shampoo',
      image: '/Images/c-shampoo.jpg',
      isActive: true,
    },
  })

  const conditionerCategory = await prisma.category.upsert({
    where: { slug: 'conditioner' },
    update: {},
    create: {
      name: 'Conditioner',
      description:
        'Nourishing conditioners to keep your hair healthy and smooth',
      slug: 'conditioner',
      image: '/Images/c-conditioner.jpg',
      isActive: true,
    },
  })

  const treatmentCategory = await prisma.category.upsert({
    where: { slug: 'treatment' },
    update: {},
    create: {
      name: 'Treatment',
      description:
        'Specialized hair treatments for deep conditioning and repair',
      slug: 'treatment',
      image: '/Images/c-treatment.jpg',
      isActive: true,
    },
  })

  console.log('✅ Categories created')
}
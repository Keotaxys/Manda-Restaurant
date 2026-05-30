'use server'

import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'

export async function login(data: FormData) {
  const password = data.get('password') as string
  const username = data.get('username') as string

  // Auto-create admin if none exists
  const adminCount = await prisma.admin.count()
  if (adminCount === 0) {
    const hash = await bcrypt.hash('admin123', 10)
    await prisma.admin.create({ data: { username: 'admin', passwordHash: hash } })
  }

  const admin = await prisma.admin.findUnique({ where: { username } })
  if (!admin) return { error: 'Invalid credentials' }

  const isValid = await bcrypt.compare(password, admin.passwordHash)
  if (!isValid) return { error: 'Invalid credentials' }

  const cookieStore = await cookies()
  cookieStore.set('admin_auth', 'true', { httpOnly: true, path: '/' })
  return { success: true }
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete('admin_auth')
}

export async function getRestaurantInfo() {
  return await prisma.restaurantInfo.findUnique({ where: { id: 1 } })
}

export async function updateRestaurantInfo(data: any) {
  await prisma.restaurantInfo.update({
    where: { id: 1 },
    data
  })
  return { success: true }
}

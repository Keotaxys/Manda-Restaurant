'use server'

import { db } from '@/lib/firebase'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'

export async function login(data: FormData) {
  const password = data.get('password') as string
  const username = data.get('username') as string

  // Check admin
  const adminDocRef = doc(db, 'config', 'admin')
  const adminDoc = await getDoc(adminDocRef)

  let adminData = adminDoc.data()
  if (!adminDoc.exists()) {
    // Auto-create admin if none exists
    const hash = await bcrypt.hash('admin123', 10)
    adminData = { username: 'admin', passwordHash: hash }
    await setDoc(adminDocRef, adminData)
  }

  if (adminData?.username !== username) return { error: 'Invalid credentials' }

  const isValid = await bcrypt.compare(password, adminData.passwordHash)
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
  const infoDoc = await getDoc(doc(db, 'config', 'restaurantInfo'))
  return infoDoc.exists() ? infoDoc.data() : null
}

export async function updateRestaurantInfo(data: any) {
  await setDoc(doc(db, 'config', 'restaurantInfo'), data, { merge: true })
  return { success: true }
}

export async function addGalleryImage(data: { url: string, order: number }) {
  const { collection, addDoc } = await import('firebase/firestore')
  const docRef = await addDoc(collection(db, 'galleryImages'), data)
  return { success: true, id: docRef.id }
}

export async function deleteGalleryImage(id: string) {
  const { deleteDoc } = await import('firebase/firestore')
  await deleteDoc(doc(db, 'galleryImages', id))
  return { success: true }
}

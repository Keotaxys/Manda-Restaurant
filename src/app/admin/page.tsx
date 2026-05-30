import { cookies } from 'next/headers'
import { getRestaurantInfo } from './actions'
import { LoginForm } from './LoginForm'
import { AdminDashboard } from './AdminDashboard'
import { db } from '@/lib/firebase'
import { collection, getDocs } from 'firebase/firestore'

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const cookieStore = await cookies()
  const isAuth = cookieStore.get('admin_auth')?.value === 'true'

  if (!isAuth) {
    return <LoginForm />
  }

  const info = await getRestaurantInfo()
  
  // Fetch Gallery Images
  const imagesSnap = await getDocs(collection(db, 'galleryImages'))
  const galleryImages = imagesSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.order - b.order)
  
  return <AdminDashboard info={info} galleryImages={galleryImages} />
}


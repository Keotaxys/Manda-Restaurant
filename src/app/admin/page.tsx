import { cookies } from 'next/headers'
import { getRestaurantInfo } from './actions'
import { LoginForm } from './LoginForm'
import { AdminDashboard } from './AdminDashboard'

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const cookieStore = await cookies()
  const isAuth = cookieStore.get('admin_auth')?.value === 'true'

  if (!isAuth) {
    return <LoginForm />
  }

  const info = await getRestaurantInfo()
  
  return <AdminDashboard info={info} />
}

'use client'

import { useState } from 'react'
import { login } from './actions'
import { useRouter } from 'next/navigation'

export function LoginForm() {
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(formData: FormData) {
    const res = await login(formData)
    if (res?.error) {
      setError(res.error)
    } else {
      router.refresh()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-container p-4">
      <div 
        className="bg-surface p-lg rounded-xl layer-shadow-1 border border-primary/10"
        style={{ width: '100%', maxWidth: '400px', minWidth: '320px' }}
      >
        <h2 className="font-headline-md text-headline-md text-primary text-center" style={{ marginBottom: '24px' }}>Admin Login</h2>
        {error && <p className="text-error text-center font-label-md" style={{ marginBottom: '16px' }}>{error}</p>}
        <form action={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label className="font-label-md text-label-md text-on-surface-variant block">Username</label>
            <input 
              name="username" 
              type="text" 
              required 
              className="border border-outline-variant rounded focus:outline-primary font-body-md"
              style={{ width: '100%', padding: '10px 12px' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label className="font-label-md text-label-md text-on-surface-variant block">Password</label>
            <input 
              name="password" 
              type="password" 
              required 
              className="border border-outline-variant rounded focus:outline-primary font-body-md"
              style={{ width: '100%', padding: '10px 12px' }}
            />
            <p className="text-caption text-on-surface-variant" style={{ opacity: 0.7, marginTop: '4px' }}>Default credentials: admin / admin123</p>
          </div>
          <button 
            type="submit" 
            className="bg-primary text-on-primary font-label-md text-label-md rounded hover:opacity-90 transition-opacity"
            style={{ width: '100%', padding: '12px', marginTop: '8px', cursor: 'pointer' }}
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  )
}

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
    <div className="min-h-screen flex items-center justify-center bg-surface-container">
      <div className="bg-surface p-lg rounded-xl layer-shadow-1 w-full max-w-md border border-primary/10">
        <h2 className="font-headline-md text-headline-md text-primary text-center mb-md">Admin Login</h2>
        {error && <p className="text-error text-center mb-sm font-label-md">{error}</p>}
        <form action={handleSubmit} className="flex flex-col gap-sm">
          <div>
            <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">Username</label>
            <input 
              name="username" 
              type="text" 
              required 
              className="w-full border border-outline-variant rounded px-sm py-xs focus:outline-primary font-body-md"
            />
          </div>
          <div>
            <label className="font-label-md text-label-md text-on-surface-variant block mb-xs">Password</label>
            <input 
              name="password" 
              type="password" 
              required 
              className="w-full border border-outline-variant rounded px-sm py-xs focus:outline-primary font-body-md"
            />
            <p className="text-caption text-on-surface-variant/70 mt-1">Default credentials: admin / admin123</p>
          </div>
          <button 
            type="submit" 
            className="w-full bg-primary text-on-primary font-label-md text-label-md py-sm rounded mt-sm hover:opacity-90 transition-opacity"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  )
}

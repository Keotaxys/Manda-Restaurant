'use client'

import { useState } from 'react'
import { updateRestaurantInfo, logout } from './actions'
import { useRouter } from 'next/navigation'

export function AdminDashboard({ info }: { info: any }) {
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSave(formData: FormData) {
    setIsSaving(true)
    const data = {
      name_en: formData.get('name_en') as string,
      name_lo: formData.get('name_lo') as string,
      description_en: formData.get('description_en') as string,
      description_lo: formData.get('description_lo') as string,
      address_en: formData.get('address_en') as string,
      address_lo: formData.get('address_lo') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      logo_url: formData.get('logo_url') as string,
    }
    
    await updateRestaurantInfo(data)
    setMessage('Saved successfully!')
    setIsSaving(false)
    router.refresh()
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="min-h-screen bg-surface-container-low p-md">
      <div className="max-w-4xl mx-auto bg-surface p-lg rounded-xl layer-shadow-1">
        <div className="flex justify-between items-center mb-lg border-b border-outline-variant/30 pb-sm">
          <h2 className="font-headline-lg text-headline-lg text-primary">Admin Dashboard</h2>
          <div className="flex gap-4 items-center">
            <a href="/" className="text-secondary underline font-label-md">View Website</a>
            <button 
              onClick={async () => { await logout(); router.refresh(); }}
              className="px-sm py-xs border border-error text-error rounded font-label-md hover:bg-error-container transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {message && <div className="bg-tertiary-fixed text-on-tertiary-fixed p-sm rounded mb-md font-label-md">{message}</div>}

        <form action={handleSave} className="flex flex-col gap-lg">
          
          {/* General Information */}
          <div>
            <h3 className="font-headline-md text-headline-md text-secondary mb-sm">General Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div>
                <label className="font-label-md block mb-xs">Restaurant Name (English)</label>
                <input name="name_en" defaultValue={info?.name_en} className="w-full border rounded p-sm font-body-md" required />
              </div>
              <div>
                <label className="font-label-md block mb-xs">Restaurant Name (Lao)</label>
                <input name="name_lo" defaultValue={info?.name_lo} className="w-full border rounded p-sm font-noto-lao" required />
              </div>
              <div>
                <label className="font-label-md block mb-xs">Description (English)</label>
                <textarea name="description_en" defaultValue={info?.description_en} className="w-full border rounded p-sm font-body-md h-24" />
              </div>
              <div>
                <label className="font-label-md block mb-xs">Description (Lao)</label>
                <textarea name="description_lo" defaultValue={info?.description_lo} className="w-full border rounded p-sm font-noto-lao h-24" />
              </div>
            </div>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="font-headline-md text-headline-md text-secondary mb-sm">Contact & Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div>
                <label className="font-label-md block mb-xs">Address (English)</label>
                <input name="address_en" defaultValue={info?.address_en} className="w-full border rounded p-sm font-body-md" required />
              </div>
              <div>
                <label className="font-label-md block mb-xs">Address (Lao)</label>
                <input name="address_lo" defaultValue={info?.address_lo} className="w-full border rounded p-sm font-noto-lao" required />
              </div>
              <div>
                <label className="font-label-md block mb-xs">Phone</label>
                <input name="phone" defaultValue={info?.phone} className="w-full border rounded p-sm font-body-md" required />
              </div>
              <div>
                <label className="font-label-md block mb-xs">Email</label>
                <input name="email" defaultValue={info?.email} type="email" className="w-full border rounded p-sm font-body-md" required />
              </div>
            </div>
          </div>

          {/* Media */}
          <div>
            <h3 className="font-headline-md text-headline-md text-secondary mb-sm">Media</h3>
            <div className="grid grid-cols-1 gap-md">
              <div>
                <label className="font-label-md block mb-xs">Logo URL</label>
                <input name="logo_url" defaultValue={info?.logo_url} className="w-full border rounded p-sm font-body-md" />
                {info?.logo_url && <img src={info.logo_url} className="h-16 mt-sm rounded-full object-cover" />}
              </div>
            </div>
          </div>

          <div className="pt-md border-t border-outline-variant/30 flex justify-end">
            <button 
              type="submit" 
              disabled={isSaving}
              className="bg-primary text-on-primary px-lg py-sm rounded font-label-md hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

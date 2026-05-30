'use client'

import { useState } from 'react'
import { updateRestaurantInfo, logout, addGalleryImage, deleteGalleryImage } from './actions'
import { useRouter } from 'next/navigation'
import { storage } from '@/lib/firebase'
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'

export interface AdminDashboardProps {
  info: any;
  galleryImages: any[];
}

export function AdminDashboard({ info, galleryImages }: AdminDashboardProps) {
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [logoFile, setLogoFile] = useState<File | null>(null)
  
  // Gallery states
  const [isUploadingGallery, setIsUploadingGallery] = useState(false)

  async function handleSave(formData: FormData) {
    setIsSaving(true)
    let finalLogoUrl = info?.logo_url

    if (logoFile) {
      try {
        const logoRef = ref(storage, `logo/${Date.now()}_${logoFile.name}`)
        const snapshot = await uploadBytes(logoRef, logoFile)
        finalLogoUrl = await getDownloadURL(snapshot.ref)
      } catch (err) {
        console.error("Failed to upload logo:", err)
        setMessage('Failed to upload logo. Ensure Firebase Storage rules allow writing.')
        setIsSaving(false)
        return
      }
    }

    const data = {
      name_en: formData.get('name_en') as string,
      name_lo: formData.get('name_lo') as string,
      description_en: formData.get('description_en') as string,
      description_lo: formData.get('description_lo') as string,
      address_en: formData.get('address_en') as string,
      address_lo: formData.get('address_lo') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      logo_url: finalLogoUrl,
    }
    
    await updateRestaurantInfo(data)
    setMessage('Saved successfully!')
    setIsSaving(false)
    setLogoFile(null)
    router.refresh()
    setTimeout(() => setMessage(''), 3000)
  }

  async function handleGalleryUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    
    setIsUploadingGallery(true)
    try {
      const imageRef = ref(storage, `gallery/${Date.now()}_${file.name}`)
      const snapshot = await uploadBytes(imageRef, file)
      const url = await getDownloadURL(snapshot.ref)
      
      const newOrder = galleryImages && galleryImages.length > 0 ? Math.max(...galleryImages.map(i => i.order)) + 1 : 0
      await addGalleryImage({ url, order: newOrder })
      
      router.refresh()
    } catch (err) {
      console.error("Gallery upload error:", err)
      alert("Failed to upload image. Check Firebase Storage rules.")
    } finally {
      setIsUploadingGallery(false)
      e.target.value = ''
    }
  }

  async function handleGalleryDelete(id: string, url: string) {
    if (!confirm('Are you sure you want to delete this image?')) return
    
    try {
      await deleteGalleryImage(id)
      
      if (url.includes('firebasestorage')) {
        try {
          const fileRef = ref(storage, url)
          await deleteObject(fileRef)
        } catch (e) {
          console.error("Storage delete error:", e)
        }
      }
      
      router.refresh()
    } catch (err) {
      console.error("Gallery delete error:", err)
      alert("Failed to delete image")
    }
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

        <form action={handleSave} className="flex flex-col gap-lg mb-xl">
          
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

          {/* Logo */}
          <div>
            <h3 className="font-headline-md text-headline-md text-secondary mb-sm">Logo</h3>
            <div className="grid grid-cols-1 gap-md">
              <div>
                <label className="font-label-md block mb-xs">Upload New Logo (Overrides current)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                  className="w-full border rounded p-sm font-body-md mb-xs" 
                />
                {(logoFile || info?.logo_url) && (
                  <div className="mt-sm">
                    <p className="text-caption mb-xs text-on-surface-variant">Current / Preview Logo:</p>
                    <img 
                      src={logoFile ? URL.createObjectURL(logoFile) : info?.logo_url} 
                      className="h-20 w-20 rounded-full object-cover border-2 border-outline-variant" 
                    />
                  </div>
                )}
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

        {/* Gallery Section */}
        <div className="border-t border-outline-variant/30 pt-lg">
          <div className="flex justify-between items-center mb-md">
            <h3 className="font-headline-md text-headline-md text-secondary">Menu / Gallery Images</h3>
            <div>
              <input 
                type="file" 
                accept="image/*"
                id="gallery-upload"
                className="hidden"
                onChange={handleGalleryUpload}
                disabled={isUploadingGallery}
              />
              <label 
                htmlFor="gallery-upload"
                className={`cursor-pointer bg-secondary text-on-secondary px-md py-sm rounded font-label-md hover:opacity-90 transition-opacity ${isUploadingGallery ? 'opacity-50 pointer-events-none' : ''}`}
              >
                {isUploadingGallery ? 'Uploading...' : 'Upload Image'}
              </label>
            </div>
          </div>
          
          {!galleryImages || galleryImages.length === 0 ? (
            <p className="text-on-surface-variant text-body-md italic">No images in the gallery yet.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
              {galleryImages.map((img) => (
                <div key={img.id} className="relative group rounded-lg overflow-hidden layer-shadow-1 aspect-square bg-surface-variant">
                  <img src={img.url} className="w-full h-full object-cover" alt="Gallery item" />
                  <div className="absolute inset-0 bg-on-surface/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => handleGalleryDelete(img.id, img.url)}
                      className="bg-error text-on-error px-sm py-xs rounded font-label-md hover:bg-error-container hover:text-error transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

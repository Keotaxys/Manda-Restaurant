import { db } from '@/lib/firebase';
import { doc, getDoc, collection, getDocs } from 'firebase/firestore';
import { HomePageClient } from '@/components/HomePageClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  // Fetch Restaurant Info
  const infoDoc = await getDoc(doc(db, 'config', 'restaurantInfo'));
  const info = infoDoc.exists() ? infoDoc.data() : null;

  // Fetch Gallery Images
  const imagesSnap = await getDocs(collection(db, 'galleryImages'));
  const images = imagesSnap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a: any, b: any) => a.order - b.order);

  return (
    <HomePageClient info={info as any} images={images as any} />
  );
}

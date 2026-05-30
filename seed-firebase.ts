import { db } from './src/lib/firebase';
import { doc, setDoc, collection, addDoc } from 'firebase/firestore';

async function seed() {
  console.log('Seeding Firebase...');
  
  await setDoc(doc(db, 'config', 'restaurantInfo'), {
    name_en: 'Manda Restaurant',
    name_lo: 'ຮ້ານອາຫານ ມານດາ',
    description_en: 'Authentic Local Cuisine and true Laotian Hospitality in the heart of the city.',
    description_lo: 'ອາຫານພື້ນເມືອງແທ້ ແລະ ການຕ້ອນຮັບແບບລາວແທ້ ໃນໃຈກາງເມືອງ.',
    address_en: '123 Heritage Street, Luang Prabang',
    address_lo: '123 ຖະໜົນມໍລະດົກ, ຫຼວງພະບາງ',
    phone: '+856 20 123 4567',
    email: 'info@mandarestaurant.com',
    logo_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=150&auto=format&fit=crop'
  });
  console.log('Added restaurantInfo');

  const images = [
    { url: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1000&auto=format&fit=crop' },
    { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop' },
    { url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1000&auto=format&fit=crop' },
    { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000&auto=format&fit=crop' },
    { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop' },
    { url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1000&auto=format&fit=crop' }
  ];

  const colRef = collection(db, 'galleryImages');
  for (let i = 0; i < images.length; i++) {
    await addDoc(colRef, { url: images[i].url, order: i });
  }
  console.log('Added gallery images');
  
  console.log('Firebase Seeding complete!');
  process.exit(0);
}

seed().catch(console.error);

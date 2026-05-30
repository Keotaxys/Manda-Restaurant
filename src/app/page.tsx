import { prisma } from '@/lib/prisma';
import { HomePageClient } from '@/components/HomePageClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const info = await prisma.restaurantInfo.findUnique({
    where: { id: 1 }
  });

  const images = await prisma.galleryImage.findMany();

  return (
    <HomePageClient info={info} images={images} />
  );
}

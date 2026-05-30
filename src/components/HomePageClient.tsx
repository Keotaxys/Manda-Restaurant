'use client'

import { useLanguage } from './LanguageProvider';

interface RestaurantInfo {
  name_en: string;
  name_lo: string;
  description_en: string | null;
  description_lo: string | null;
  address_en: string;
  address_lo: string;
  phone: string;
  email: string;
  logo_url: string | null;
}

interface GalleryImage {
  id: number;
  url: string;
}

interface HomePageClientProps {
  info: RestaurantInfo | null;
  images: GalleryImage[];
}

export function HomePageClient({ info, images }: HomePageClientProps) {
  const { language, toggleLanguage } = useLanguage();

  if (!info) return <div>No data found.</div>;

  const name = language === 'en' ? info.name_en : info.name_lo;
  const desc = language === 'en' ? info.description_en : info.description_lo;
  const addr = language === 'en' ? info.address_en : info.address_lo;

  return (
    <>
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 bg-background/95 backdrop-blur-md border-b border-primary/10">
        <div 
          onClick={toggleLanguage}
          className="flex items-center gap-xs text-primary cursor-pointer active:opacity-70 transition-opacity hover:opacity-80"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>language</span>
          <span className="font-label-md text-label-md">{language === 'en' ? 'EN/LA' : 'ລາວ/EN'}</span>
        </div>
        <div className="flex-1 flex justify-center">
          <h1 className="font-display-lg text-display-lg-mobile tracking-widest text-primary hidden md:block">
            {name.toUpperCase()}
          </h1>
          {info.logo_url && (
            <img 
              alt={`${name} Logo`} 
              className="h-12 w-12 rounded-full object-cover md:hidden border border-primary/10" 
              src={info.logo_url} 
            />
          )}
        </div>
        <div className="hidden md:flex gap-md font-label-md text-label-md text-on-surface-variant items-center">
          <a className="text-primary font-bold border-b-2 border-primary pb-1" href="#home">{language === 'en' ? 'Home' : 'ໜ້າຫຼັກ'}</a>
          <a className="hover:text-primary transition-colors duration-300" href="#story">{language === 'en' ? 'Our Story' : 'ເລື່ອງລາວຂອງພວກເຮົາ'}</a>
          <a className="hover:text-primary transition-colors duration-300" href="#gallery">{language === 'en' ? 'Gallery' : 'ຮູບພາບ'}</a>
          <a className="hover:text-primary transition-colors duration-300" href="#contact">{language === 'en' ? 'Contact' : 'ຕິດຕໍ່'}</a>
        </div>
        <button className="font-label-md text-label-md text-on-primary bg-primary-container hover:bg-primary-container/90 px-sm py-xs rounded transition-colors duration-300 ml-sm md:ml-0">
          {language === 'en' ? 'RESERVE' : 'ຈອງໂຕະ'}
        </button>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center" id="home">
          <div className="absolute inset-0 z-0">
            {/* Background Image (Using first gallery image for Hero) */}
            <img 
              alt="Manda Restaurant Interior" 
              className="w-full h-full object-cover object-center" 
              src={images[1]?.url || info.logo_url || ''} 
            />
            <div className="absolute inset-0 hero-gradient"></div>
          </div>
          
          <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center gap-md">
            {info.logo_url && (
              <img 
                alt={`${name} Logo`} 
                className="h-24 w-24 md:h-32 md:w-32 rounded-full border-2 border-primary-fixed shadow-2xl mb-sm object-cover" 
                src={info.logo_url} 
              />
            )}
            <h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary drop-shadow-md">
              {name}
            </h2>
            <p className="font-headline-md text-headline-md text-primary-fixed-dim opacity-90 text-center max-w-2xl">
              {language === 'en' ? info.description_en : info.description_lo} <br className="md:hidden" />
              <span className="opacity-80 block mt-2 text-lg">
                {language === 'en' ? info.description_lo : info.description_en}
              </span>
            </p>
            <div className="mt-lg">
              <button className="bg-primary-container text-on-primary px-gutter py-sm rounded font-label-md text-label-md hover:bg-primary transition-colors layer-shadow-1">
                {language === 'en' ? 'View Menu' : 'ເບິ່ງລາຍການອາຫານ'}
              </button>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-xl px-margin-mobile md:px-margin-desktop bg-surface" id="story">
          <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-lg items-center">
            <div className="col-span-1 md:col-span-5 relative">
              <div className="aspect-[3/4] w-full rounded-lg overflow-hidden border border-primary/10 layer-shadow-1">
                <img 
                  alt="Our Story" 
                  className="w-full h-full object-cover" 
                  src={images[2]?.url || ''} 
                />
              </div>
              <div className="absolute -bottom-md -right-md w-3/4 aspect-square bg-surface-container-high rounded-lg -z-10 hidden md:block"></div>
            </div>
            
            <div className="col-span-1 md:col-span-7 flex flex-col gap-md pl-0 md:pl-lg">
              <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary border-b border-primary/20 pb-sm inline-block w-fit">
                {language === 'en' ? 'Our Heritage' : 'ຄວາມເປັນມາຂອງພວກເຮົາ'}
              </h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                {language === 'en' ? 
                  "Manda Restaurant operates as a proud Sole Proprietorship, deeply rooted in the rich culinary traditions of our local community. We believe in serving more than just food; we serve experiences built on authentic hospitality and recipes passed down through generations." : 
                  "ຮ້ານອາຫານ ມານດາ ດຳເນີນທຸລະກິດແບບເຈົ້າຂອງຄົນດຽວ, ຮັກສາຮີດຄອງປະເພນີການເຮັດອາຫານທ້ອງຖິ່ນຢ່າງເລິກເຊິ່ງ. ພວກເຮົາເຊື່ອໃນການບໍລິການທີ່ຫຼາຍກວ່າອາຫານ; ພວກເຮົາບໍລິການປະສົບການທີ່ສ້າງຂຶ້ນຈາກການຕ້ອນຮັບອັນແທ້ຈິງ ແລະ ສູດອາຫານທີ່ສືບທອດກັນມາ."
                }
              </p>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-xl bg-surface-container-low px-margin-mobile md:px-margin-desktop" id="gallery">
          <div className="max-w-screen-xl mx-auto flex flex-col gap-lg">
            <div className="text-center">
              <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
                {language === 'en' ? 'Atmosphere & Cuisine' : 'ບັນຍາກາດ ແລະ ອາຫານ'}
              </h3>
              <p className="font-label-md text-label-md text-on-surface-variant mt-xs uppercase">
                {language === 'en' ? 'A GLIMPSE INTO MANDA' : 'ພາບບັນຍາກາດຮ້ານມານດາ'}
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-xs md:gap-sm">
              {images.slice(0, 6).map((img, idx) => (
                <div key={img.id} className="aspect-square bg-surface border border-primary/5 overflow-hidden group">
                  <img 
                    alt={`Gallery Image ${idx + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    src={img.url} 
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Location */}
        <section className="py-xl bg-surface px-margin-mobile md:px-margin-desktop" id="contact">
          <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-lg bg-surface-container border border-outline-variant/30 p-lg rounded-xl layer-shadow-1">
            <div className="flex flex-col gap-md justify-center">
              <div>
                <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
                  {language === 'en' ? 'Visit Us' : 'ມາຢ້ຽມຢາມພວກເຮົາ'}
                </h3>
                <p className="font-label-md text-label-md text-on-surface-variant mt-xs">
                  {language === 'en' ? 'CONTACT & LOCATION' : 'ຕິດຕໍ່ ແລະ ທີ່ຕັ້ງ'}
                </p>
              </div>
              
              <div className="flex flex-col gap-sm mt-sm">
                <div className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-primary mt-xs">location_on</span>
                  <div>
                    <p className="font-body-md text-body-md text-on-surface">{addr}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">call</span>
                  <p className="font-body-md text-body-md text-on-surface">{info.phone}</p>
                </div>
                
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">mail</span>
                  <p className="font-body-md text-body-md text-on-surface">{info.email}</p>
                </div>
              </div>
            </div>
            
            <div className="h-64 md:h-full min-h-[300px] bg-surface-dim rounded border border-outline-variant/50 relative overflow-hidden flex items-center justify-center">
              <span className="material-symbols-outlined text-primary/20 text-[64px]">map</span>
              <div className="absolute inset-0 bg-secondary-container/10 flex items-center justify-center">
                <p className="font-label-md text-label-md text-on-surface-variant bg-surface/80 px-sm py-xs rounded backdrop-blur-sm">
                  {language === 'en' ? 'Map View Placeholder' : 'ແຜນທີ່ຕັ້ງຮ້ານ'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-xl px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-md bg-primary dark:bg-primary-container">
        <h4 className="font-headline-md text-headline-md text-on-primary text-center md:text-left uppercase">
          {name}
        </h4>
        
        <div className="flex flex-wrap justify-center gap-md">
          <a className="font-label-md text-label-md text-on-primary/80 hover:text-secondary-container transition-all" href="#menu">
            {language === 'en' ? 'Menu' : 'ເມນູ'}
          </a>
          <a className="font-label-md text-label-md text-on-primary/80 hover:text-secondary-container transition-all" href="#story">
            {language === 'en' ? 'Our Story' : 'ເລື່ອງລາວ'}
          </a>
          <a className="font-label-md text-label-md text-on-primary/80 hover:text-secondary-container transition-all" href="#gallery">
            {language === 'en' ? 'Gallery' : 'ຮູບພາບ'}
          </a>
          <a className="font-label-md text-label-md text-on-primary/80 hover:text-secondary-container transition-all" href="#contact">
            {language === 'en' ? 'Contact' : 'ຕິດຕໍ່'}
          </a>
        </div>
        
        <div className="flex flex-col items-center md:items-end font-body-md text-body-md text-on-primary/80">
          <p>© 2026 {name}. {language === 'en' ? 'Authentic Laotian Hospitality.' : 'ການຕ້ອນຮັບແບບລາວແທ້.'}</p>
          <a className="font-caption text-caption hover:underline mt-xs opacity-70" href="#">
            {language === 'en' ? 'Privacy Policy' : 'ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ'}
          </a>
        </div>
      </footer>
    </>
  );
}

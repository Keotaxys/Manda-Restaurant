import type { Metadata } from "next";
import { Inter, Playfair_Display, Noto_Sans_Lao } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-playfair' });
const notoSansLao = Noto_Sans_Lao({ subsets: ["lao"], weight: ['400', '600', '700'], variable: '--font-noto-lao' });

export const metadata: Metadata = {
  title: "MANDA | Authentic Laotian Hospitality",
  description: "Authentic Local Cuisine / ຮ້ານອາຫານ ມານດາ - ອາຫານພື້ນເມືອງແທ້",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} ${notoSansLao.variable} antialiased bg-background text-on-background selection:bg-primary/20 selection:text-primary font-inter`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

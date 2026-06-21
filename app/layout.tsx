import type { Metadata } from "next";
import { stix, inter } from "../lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Regalo — Revealing Elegance",
  description:
    "Discover Regalo, a premium gifting and luxury jewelry display brand. Transforming every presentation into an unforgettable experience with handcrafted velvet boxes and gold detailing.",
  keywords: "luxury gifting, jewelry display, velvet boxes, gold trim, premium display, Regalo",
  authors: [{ name: "Regalo Artisans" }],
  openGraph: {
    title: "Regalo — Revealing Elegance",
    description: "Handcrafted velvet gifting and luxury jewelry display trunks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${stix.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-stix bg-regaloBg text-navy min-h-screen relative antialiased selection:bg-gold/30 selection:text-navy">
        
        {/* Main Content Area */}
        <main className="relative z-10 w-full min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "THE RED LINE • Watch Premium Web Film Online",
  description: "Rent the critically acclaimed cyber-thriller THE RED LINE by RG Graphic & Production. Stream in Full HD with immersive surround audio. Rent now for just $1.00.",
  keywords: ["The Red Line", "Web Film", "Sci-Fi Thriller", "Pay-Per-View Movie", "Cinematic Landing Page", "RG Graphic & Production"],
  openGraph: {
    title: "THE RED LINE • Watch Premium Web Film Online",
    description: "Rent the critically acclaimed cyber-thriller THE RED LINE. Watch in Full HD for just $1.00.",
    images: [{ url: "/movie_backdrop.png", width: 1200, height: 630, alt: "THE RED LINE Movie Backdrop" }],
    type: "video.movie",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased bg-black`}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-100 selection:bg-red-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Ansh Tathe — Full Stack Developer & AI Engineer",
  description:
    "Portfolio of Ansh Tathe — CSE (AI & DS) student, Full Stack Developer, and UI/UX Enthusiast. Building immersive digital experiences through code and creativity.",
  keywords: [
    "Ansh Tathe",
    "Full Stack Developer",
    "AI Engineer",
    "Portfolio",
    "React",
    "Next.js",
    "Machine Learning",
    "Web Developer Pune",
  ],
  authors: [{ name: "Ansh Tathe" }],
  openGraph: {
    title: "Ansh Tathe — Full Stack Developer & AI Engineer",
    description: "Building immersive digital experiences through code and creativity.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ansh Tathe",
    description: "Full Stack Developer & AI Engineer",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ backgroundColor: "#080808" }}>
        <LenisProvider>
          <CustomCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}

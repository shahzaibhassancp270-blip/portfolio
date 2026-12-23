import type { Metadata } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shahzaib Hassan | DevOps Engineer & Cloud Enthusiast",
  description: "Explore the portfolio of Shahzaib Hassan, a Software Engineering professional focused on DevOps, AWS Cloud, Linux, Docker, CI/CD, and infrastructure automation.",
  openGraph: {
    title: "Shahzaib Hassan | DevOps Engineer & Cloud Enthusiast",
    description: "Engineering Reliable Infrastructure. Automating the Future.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Coding  Textbooks",
  description:
    "Fourteen textbooks, one shared project. Download the complete full-stack developer series: Next.js, Python, TypeScript, Tailwind, Docker, Streamlit, Flet and more.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-neutral-900">
        <header className=" top-0 z-10 border-b border-black bg-blue-400 p-8">
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center bg-purple-600 text-sm font-bold tracking-tight text-white rounded-3xl">
                FS
              </span>
              <span className="text-base font-bold tracking-tight text-black sm:text-lg">
                Full-Stack Textbooks
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <a
                href="#books"
                className="hidden text-sm font-medium text-neutral-700 hover:text-black sm:block"
              >
                Browse the books
              </a>
              <Image
                src="/logo.jpg"
                alt="Launch Narrative Software"
                width={1179}
                height={667}
                className="h-20 w-auto rounded-md "
              />
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-black text-white">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-10 sm:px-6 lg:px-8">
            <p className="text-lg font-bold tracking-tight">
              The Full-Stack Developer Textbook Series
            </p>
            <p className="max-w-2xl text-sm leading-6 text-neutral-300">
              Fourteen textbooks, one shared project — from your first Python
              script to a deployed, full-stack app. Every book is free to
              download as a PDF.
            </p>
            <p className="text-xs tracking-wide text-neutral-400">
              Published by Launch Narrative Software
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

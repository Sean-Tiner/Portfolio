import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Github, Mail } from "lucide-react";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sean Tiner | Full Stack Developer (Rust, Laravel, Next.js)",
    description:
      "Full stack developer in Nairobi building APIs and web apps with Rust (Actix, Diesel), Laravel, AdonisJS, TypeScript and Next.js. Try live API demos.",
    metadataBase: new URL("https://sean-tiner.vercel.app"),
    openGraph: {
      title: "Sean Tiner | Full Stack Developer",
      description: "Rust, Laravel and Next.js projects with live API demos.",
      url: "/",
      type: "website",
    },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-950`}>

        {children}

        {/* Global Footer */}
        <footer className="bg-gray-900 border-t border-gray-800 text-gray-400">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

              {/* Brand */}
              <div>
                <h3 className="text-white text-xl font-bold mb-2">Sean Tiner</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Full Stack Developer building modern, scalable web applications with TypeScript, React, Next.js, AdonisJS, PHP, Laravel and more.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  {['home', 'about', 'skills', 'projects', 'demos', 'contact'].map((link) => (
                    <li key={link}>
                      <Link
                        href={`/${link === 'home' ? '' : link}`}
                        className="hover:text-teal-400 transition-colors capitalize"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact & Social */}
              <div>
                <h4 className="text-white font-semibold mb-4">Connect</h4>
                <div className="flex gap-4 mb-4">
                  <a href="https://github.com/Sean-Tiner" target="_blank" rel="noopener noreferrer"
                    className="hover:text-teal-400 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="mailto:tinersean942.com"
                    className="hover:text-teal-400 transition-colors">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
                <p className="text-sm">Based in Carlifonia, United States of America</p>
              </div>

            </div>

            {/* Bottom bar */}
            <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
              <p>© {new Date().getFullYear()} Sean Tiner. All rights reserved.</p>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}

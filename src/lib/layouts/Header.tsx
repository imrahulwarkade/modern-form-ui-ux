"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform duration-300">
            T
          </div>
          <span className="text-2xl font-bold tracking-tight text-gray-900 group-hover:text-primary transition-colors duration-300">
            Tone<span className="text-primary">Op</span>
          </span>
        </Link>
      </div>
    </header>
  );
}

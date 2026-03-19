"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <span className="text-2xl">🏠</span>
          <span className="font-bold text-lg text-primary">ほいくのいえ</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/navigator" className="text-gray-600 hover:text-primary no-underline">
            開業ナビ
          </Link>
          <Link href="/simulator" className="text-gray-600 hover:text-primary no-underline">
            収入シミュレーター
          </Link>
          <Link href="/self-check" className="text-gray-600 hover:text-primary no-underline">
            自宅チェック
          </Link>
          <Link href="/templates" className="text-gray-600 hover:text-primary no-underline">
            書類テンプレート
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニュー"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden border-t border-gray-100 bg-white">
          <Link
            href="/navigator"
            className="block px-4 py-3 text-gray-600 hover:bg-gray-50 no-underline"
            onClick={() => setMenuOpen(false)}
          >
            開業ナビ
          </Link>
          <Link
            href="/simulator"
            className="block px-4 py-3 text-gray-600 hover:bg-gray-50 no-underline"
            onClick={() => setMenuOpen(false)}
          >
            収入シミュレーター
          </Link>
          <Link
            href="/self-check"
            className="block px-4 py-3 text-gray-600 hover:bg-gray-50 no-underline"
            onClick={() => setMenuOpen(false)}
          >
            自宅チェック
          </Link>
          <Link
            href="/templates"
            className="block px-4 py-3 text-gray-600 hover:bg-gray-50 no-underline"
            onClick={() => setMenuOpen(false)}
          >
            書類テンプレート
          </Link>
        </nav>
      )}
    </header>
  );
}

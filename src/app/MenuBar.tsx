"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image'
import { useLanguage } from './components/LanguageContext';
import { subscribeToScroll } from './components/scroll';
import { localizedPath } from '@/lib/site';

export default function MenuBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { lang, setLanguage, t } = useLanguage();

  useEffect(() => {
    const teamSection = document.getElementById('team-section');
    if (!teamSection) return;

    const handleScroll = () => {
      const rect = teamSection.getBoundingClientRect();
      const isInWhiteSection = rect.top <= window.innerHeight / 2;
      setIsScrolled((current) => current === isInWhiteSection ? current : isInWhiteSection);
    };

    return subscribeToScroll(handleScroll);
  }, []);

  return (
    <nav className={`nav-bar fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 ${isScrolled ? 'menu-white' : 'menu-black'}`}>
      <div className={`nav-bar__inner w-full max-w-5xl bg-transparent backdrop-blur-md border rounded-3xl ${isScrolled ? 'border-black/20' : 'border-white'}`}>
        <div className="px-4 sm:px-6 lg:px-8 min-w-0">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href={localizedPath("/", lang)} className="menu-text text-xl font-normal">
                <Image
                  src="/cymurghs.png"
                  width={572}
                  height={593}
                  className="h-8 w-auto object-contain"
                  alt="Cymurghs Logo"
                />
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:block ml-auto">
              <div className="flex items-center space-x-2">
                <a
                  href={localizedPath("/#home", lang)}
                  className="menu-text px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                >
                  {t.menu.home}
                </a>
                <a
                  href={localizedPath("/caliper", lang)}
                  className="menu-text px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                >
                  {t.menu.caliper}
                </a>
                <a
                  href={localizedPath("/about", lang)}
                  className="menu-text px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                >
                  {t.menu.about}
                </a>
                <a
                  href={localizedPath("/blog", lang)}
                  className="menu-text px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                >
                  {t.menu.blog}
                </a>
                <a
                  href={localizedPath("/services", lang)}
                  className="menu-text px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                >
                  {t.menu.services}
                </a>
                <a
                  href={localizedPath("/awards", lang)}
                  className="menu-text px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                >
                  {t.menu.awards}
                </a>
                <a
                  href={localizedPath("/contact", lang)}
                  className="menu-text px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                >
                  {t.menu.contact}
                </a>
                <div
                  className={`ml-2 inline-flex items-center rounded-full border px-1 py-1 ${
                    isScrolled ? 'border-black/25' : 'border-white/35'
                  }`}
                  role="group"
                  aria-label={t.menu.selectorAria}
                >
                  {(['tr', 'en', 'zh'] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLanguage(item)}
                      className={`px-2 py-1 text-xs rounded-full transition-colors ${
                        lang === item
                          ? isScrolled
                            ? 'bg-black text-white'
                            : 'bg-white text-black'
                          : 'menu-text opacity-80 hover:opacity-100'
                      }`}
                    >
                      {item === 'tr' ? 'TR' : item === 'en' ? 'EN' : '中文'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLanguage(lang === 'tr' ? 'en' : lang === 'en' ? 'zh' : 'tr')}
                className={`menu-text text-xs px-2.5 py-1.5 rounded-full border ${
                  isScrolled ? 'border-black/25 text-black' : 'border-white/35 text-white'
                }`}
                aria-label={t.menu.switchAria}
              >
                {lang === 'tr' ? 'TR' : lang === 'en' ? 'EN' : '中文'}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset transition-colors ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-500' 
                    : 'text-gray-300 hover:text-cyan-400 hover:bg-gray-800 focus:ring-cyan-500'
                }`}
                aria-expanded={isMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                {!isMenuOpen ? (
                  <svg
                    className="block h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg
                    className="block h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className={`px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t ${isScrolled ? 'border-black/20' : 'border-white/20'}`}>
              <a
                href={localizedPath("/#home", lang)}
                className="menu-text block px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.menu.home}
              </a>


              <a
                href={localizedPath("/caliper", lang)}
                className="menu-text block px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.menu.caliper}
              </a>

              <a
                href={localizedPath("/about", lang)}
                className="menu-text block px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.menu.about}
              </a>
              <a
                href={localizedPath("/blog", lang)}
                className="menu-text block px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.menu.blog}
              </a>
              <a
                href={localizedPath("/services", lang)}
                className="menu-text block px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.menu.services}
              </a>
              <a
                href={localizedPath("/awards", lang)}
                className="menu-text block px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.menu.awards}
              </a>
              <a
                href={localizedPath("/contact", lang)}
                className="menu-text block px-3 py-2 text-base font-normal transition-all hover:opacity-80"
                onClick={() => setIsMenuOpen(false)}
              >
                {t.menu.contact}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}


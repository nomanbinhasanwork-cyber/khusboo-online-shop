import React, { useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { CategoryItem, FilterCategory, LanguageMode } from './shopTypes';

interface HeaderProps {
  categories: CategoryItem[];
  activeCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  onGoHome: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  lang: LanguageMode;
}

export const Header: React.FC<HeaderProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  onGoHome,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  lang,
}) => {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleNavClick = (cat: FilterCategory) => {
    onSelectCategory(cat);
    onGoHome();
    window.setTimeout(() => {
      const catalog = document.getElementById('catalog');
      if (catalog) {
        catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F5]/95 backdrop-blur-md border-b border-[#E7DFD9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark & Wordmark */}
        <button
          type="button"
          onClick={() => {
            onGoHome();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#189AB4] rounded-lg cursor-pointer"
        >
          <img
            src="/assets/aistudio/logo_39b3a426.jpg"
            alt="KHUSBOO ONLINE SHOP logo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover border border-[#D2998C]/60 shrink-0"
          />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#1C1C1C] whitespace-nowrap shrink-0">
            KHUSBOO ONLINE SHOP
          </span>
        </button>

        {/* Zone 2: Category Navigation Links */}
        <nav
          aria-label="Product categories"
          className="hidden xl:flex items-center gap-5 text-sm font-medium text-[#574F4A] overflow-x-auto"
        >
          <button
            type="button"
            onClick={() => handleNavClick('All')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#189AB4] rounded cursor-pointer ${
              activeCategory === 'All' ? 'text-[#1C1C1C] font-semibold' : 'hover:text-[#1C1C1C]'
            }`}
          >
            {lang === 'bn' ? 'সব পণ্য' : 'All'}
            {activeCategory === 'All' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#189AB4] rounded-full"
              />
            )}
          </button>

          {categories.slice(0, 5).map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleNavClick(cat.name)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#189AB4] rounded cursor-pointer ${
                  isActive ? 'text-[#1C1C1C] font-semibold' : 'hover:text-[#1C1C1C]'
                }`}
              >
                {lang === 'bn' ? cat.nameBn || cat.name : cat.name}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#189AB4] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search & Cart Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden md:flex items-center relative w-52 lg:w-60">
            <Search
              className="w-4 h-4 text-[#736963] absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={lang === 'bn' ? 'পণ্য খুঁজুন...' : 'Search products...'}
              aria-label="Search products"
              className="w-full h-9 pl-9 pr-8 text-sm bg-white border border-[#E2D9D2] rounded-lg text-[#1C1C1C] placeholder:text-[#8A807A] focus:outline-none focus:border-[#189AB4] focus:ring-2 focus:ring-[#189AB4]/15 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 p-1 text-[#736963] hover:text-[#1C1C1C] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
            aria-expanded={mobileSearchOpen}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[#E2D9D2] bg-white text-[#1C1C1C] hover:border-[#D2998C] transition-colors cursor-pointer"
          >
            {mobileSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="h-10 px-3.5 sm:px-4 flex items-center gap-2 rounded-lg bg-[#1C1C1C] text-[#FAF7F5] text-sm font-medium hover:bg-[#32302F] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#189AB4] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#D2998C]" aria-hidden="true" />
            <span className="hidden sm:inline">{lang === 'bn' ? 'ব্যাগ' : 'Cart'}</span>
            <span className="min-w-5 h-5 px-1.5 inline-flex items-center justify-center rounded-md bg-[#189AB4] text-white text-xs font-semibold tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 pt-1 border-t border-[#E7DFD9] bg-[#FAF7F5]">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#736963] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={lang === 'bn' ? 'পণ্য বা ক্যাটাগরি খুঁজুন...' : 'Search by product or category...'}
              aria-label="Search products"
              autoFocus
              className="w-full h-10 pl-9 pr-9 text-sm bg-white border border-[#E2D9D2] rounded-lg text-[#1C1C1C] placeholder:text-[#8A807A] focus:outline-none focus:border-[#189AB4]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#736963]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

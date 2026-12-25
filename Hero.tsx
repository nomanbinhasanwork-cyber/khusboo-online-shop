import React from 'react';
import { ArrowRight, Phone, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import {
  CategoryItem,
  DeliverySettings,
  FilterCategory,
  LanguageMode,
} from './shopTypes';
import heroBanner from './banner.jpg';
interface HeroProps {
  categories: CategoryItem[];
  deliverySettings: DeliverySettings;
  onShopNow: () => void;
  onSelectCategory: (cat: FilterCategory) => void;
  lang: LanguageMode;
}

export const Hero: React.FC<HeroProps> = ({
  categories,
  deliverySettings,
  onShopNow,
  onSelectCategory,
  lang,
}) => {
  const handleQuickCategory = (catName: string) => {
    onSelectCategory(catName);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const firstZone = deliverySettings.zones[0];
  const lastZone = deliverySettings.zones[deliverySettings.zones.length - 1];

  return (
    <section id="top" className="border-b border-[#E7DFD9] bg-[#FAF7F5]">
    {/* Full-Width Edge-to-Edge Hero Banner */}
      <div className="relative w-full overflow-hidden">
        <img
          src={heroBanner}
          alt="KHUSBOO ONLINE SHOP boutique collection backdrop"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF7F5]/95 via-[#FAF7F5]/75 to-transparent"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF7F5]/92 via-[#FAF7F5]/68 to-transparent"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl flex flex-col items-start">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#574F4A] mb-3">
              {lang === 'bn'
                ? 'কিউরেটেড বুটিক · সারা বাংলাদেশে ক্যাশ অন ডেলিভারি'
                : 'Curated Boutique · Nationwide Cash on Delivery'}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-tight text-[#1C1C1C] text-balance">
              KHUSBOO ONLINE SHOP
            </h1>

            <p className="mt-3 font-display italic text-xl sm:text-2xl text-[#9B5548]">
              “Quality never goes out of fashion”
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3B3430] max-w-xl">
              {lang === 'bn'
                ? 'দৈনন্দিন ফ্যাশনেবল পোশাক, শীতের উষ্ণ কালেকশন, জেন্টল স্কিন কেয়ার এবং প্রয়োজনীয় স্মার্ট গ্যাজেট—সব এক ঠিকানায়।'
                : 'Thoughtfully curated everyday clothing, cozy winter knits, gentle barrier skincare, and reliable lifestyle gadgets — delivered straight to your doorstep.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onShopNow}
                className="h-11 px-6 inline-flex items-center gap-2 rounded-lg bg-[#189AB4] text-white text-sm font-semibold hover:bg-[#137E94] active:scale-[0.99] transition-all duration-150 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#189AB4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F5] whitespace-nowrap cursor-pointer"
              >
                <span>{lang === 'bn' ? 'এখনই কিনুন' : 'Shop Now'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="tel:01997657373"
                className="h-11 px-5 inline-flex items-center gap-2 rounded-lg border border-[#D2998C] bg-white/95 text-[#1C1C1C] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shadow-xs"
              >
                <Phone className="w-4 h-4 text-[#189AB4]" aria-hidden="true" />
                <span className="tabular-nums">01997657373</span>
              </a>
            </div>

            <div className="mt-8 w-full pt-5 border-t border-[#1C1C1C]/12">
              <p className="text-xs font-semibold text-[#574F4A] mb-2.5">
                {lang === 'bn' ? 'জনপ্রিয় ক্যাটাগরি' : 'Browse Collections'}
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleQuickCategory(cat.name)}
                    className="h-9 px-4 rounded-lg border border-[#D9CEC5] bg-white/92 text-xs sm:text-sm font-medium text-[#1C1C1C] hover:border-[#189AB4] hover:text-[#147E93] transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer"
                  >
                    {lang === 'bn' ? cat.nameBn || cat.name : cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Storefront Trust Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="flex items-start gap-3">
          <Truck className="w-5 h-5 text-[#189AB4] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#1C1C1C] tabular-nums">
              {firstZone ? `${firstZone.name} ৳${firstZone.charge}` : 'Fast Local Delivery'}
            </p>
            <p className="text-xs text-[#665E5A] tabular-nums">
              {lastZone && lastZone.id !== firstZone?.id ? `${lastZone.name} ৳${lastZone.charge}` : ''}
              {deliverySettings.freeDeliveryEnabled
                ? ` · Free over ৳${deliverySettings.freeDeliveryMinAmount.toLocaleString('en-US')}`
                : ''}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#189AB4] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#1C1C1C]">
              {lang === 'bn' ? 'অনলাইন পেমেন্টে ১০% ছাড়' : '10% Off Online Payment'}
            </p>
            <p className="text-xs text-[#665E5A]">
              {lang === 'bn' ? 'বিকাশ, রকেট ও ব্যাংক পেমেন্ট' : 'bKash, Rocket, Bank & COD'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <RefreshCw className="w-5 h-5 text-[#189AB4] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#1C1C1C]">
              {lang === 'bn' ? '৭ দিনের সহজ এক্সচেঞ্জ' : '7-Day Easy Exchange'}
            </p>
            <p className="text-xs text-[#665E5A]">
              {lang === 'bn' ? 'সাইজ ও কোয়ালিটি গ্যারান্টি' : 'Hassle-free size & quality check'}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#189AB4] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#1C1C1C] tabular-nums">01997657373</p>
            <p className="text-xs text-[#665E5A]">
              {lang === 'bn' ? 'সরাসরি অর্ডার ও সাপোর্ট' : 'Direct order & WhatsApp support'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

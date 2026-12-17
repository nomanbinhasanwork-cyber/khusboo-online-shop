import React from 'react';
import { Facebook, Lock, Phone, ShieldCheck } from 'lucide-react';
import {
  CategoryItem,
  DeliverySettings,
  FilterCategory,
  LanguageMode,
} from './shopTypes';

interface FooterProps {
  categories: CategoryItem[];
  deliverySettings: DeliverySettings;
  onSelectCategory: (cat: FilterCategory) => void;
  onGoHome: () => void;
  onOpenAdminSignIn: () => void;
  isAdminSignedIn: boolean;
  lang: LanguageMode;
}

export const Footer: React.FC<FooterProps> = ({
  categories,
  deliverySettings,
  onSelectCategory,
  onGoHome,
  onOpenAdminSignIn,
  isAdminSignedIn,
  lang,
}) => {
  const handleJump = (cat: FilterCategory) => {
    onSelectCategory(cat);
    onGoHome();
    window.setTimeout(() => {
      const el = document.getElementById('catalog');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const zoneSummary = deliverySettings.zones
    .slice(0, 3)
    .map((z) => `${z.name} ৳${z.charge}`)
    .join(' · ');

  return (
    <footer className="bg-[#1C1C1C] text-[#FAF7F5] border-t border-[#2E2C2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/logo_39b3a426.jpg"
                alt="KHUSBOO ONLINE SHOP logo"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border border-[#D2998C]"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  KHUSBOO ONLINE SHOP
                </p>
                <p className="text-xs italic text-[#D2998C]">“Quality never goes out of fashion”</p>
              </div>
            </div>

            <p className="text-sm text-[#CFC7C1] leading-relaxed max-w-md">
              {lang === 'bn'
                ? 'আপনার প্রতিদিনের পোশাক, শীতের ফ্যাশন, স্কিন কেয়ার এবং স্মার্ট লাইফস্টাইল পণ্যের বিশ্বস্ত অনলাইন বুটিক।'
                : 'Your trusted Bangladeshi boutique for everyday clothing, cozy winter essentials, gentle skincare, and thoughtfully chosen lifestyle gadgets.'}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D2998C] mb-3.5">
              {lang === 'bn' ? 'ক্যাটাগরি' : 'Collections'}
            </p>
            <ul className="space-y-2.5 text-sm text-[#E2DBD5]">
              <li>
                <button
                  type="button"
                  onClick={() => handleJump('All')}
                  className="hover:text-[#D2998C] transition-colors cursor-pointer"
                >
                  {lang === 'bn' ? 'সব পণ্য' : 'All'}
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleJump(cat.name)}
                    className="hover:text-[#D2998C] transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? cat.nameBn || cat.name : cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D2998C] mb-3.5">
              {lang === 'bn' ? 'যোগাযোগ ও অর্ডার সাপোর্ট' : 'Contact & Order Desk'}
            </p>
            <div className="space-y-3">
              <a
                href="tel:01997657373"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#262423] border border-[#363331] hover:border-[#189AB4] transition-colors"
              >
                <span className="w-9 h-9 rounded-lg bg-[#189AB4] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-[#BDB4AE]">
                    {lang === 'bn' ? 'সরাসরি কল করুন' : 'Call or WhatsApp'}
                  </p>
                  <p className="text-sm font-semibold text-white tabular-nums">01997657373</p>
                </div>
              </a>

              <a
                href="https://www.facebook.com/khusboo360/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#262423] border border-[#363331] hover:border-[#189AB4] transition-colors"
              >
                <span className="w-9 h-9 rounded-lg bg-[#1877F2] flex items-center justify-center shrink-0">
                  <Facebook className="w-4 h-4 text-white" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#BDB4AE]">
                    {lang === 'bn' ? 'ফেসবুক পেজ' : 'Follow on Facebook'}
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    facebook.com/khusboo360
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2E2C2B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9E958F]">
          <p>© {new Date().getFullYear()} KHUSBOO ONLINE SHOP. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="tabular-nums">{zoneSummary}</span>
            <button
              type="button"
              onClick={onOpenAdminSignIn}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#3A3735] bg-[#262423] text-[#E2DBD5] hover:border-[#189AB4] hover:text-white transition-colors cursor-pointer"
            >
              {isAdminSignedIn ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#189AB4]" aria-hidden="true" />
                  <span>Admin Panel</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-[#D2998C]" aria-hidden="true" />
                  <span>Admin Sign In</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

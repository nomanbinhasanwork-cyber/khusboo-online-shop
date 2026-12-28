import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Zap,
} from 'lucide-react';
import { DeliverySettings, LanguageMode, Product, ProductColor } from './shopTypes';
import { ProductVisual } from './ProductVisual';

interface ProductDetailsPageProps {
  product: Product;
  initialColor?: ProductColor;
  deliverySettings: DeliverySettings;
  lang: LanguageMode;
  onBackToShop: () => void;
  onAddToCart: (product: Product, size: string, color: ProductColor, quantity: number) => void;
  onBuyNow: (product: Product, size: string, color: ProductColor, quantity: number) => void;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  product,
  initialColor,
  deliverySettings,
  lang,
  onBackToShop,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Standard');
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    initialColor || product.colors[0]
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedSize(product.sizes[0] || 'Standard');
    setSelectedColor(initialColor || product.colors[0]);
    setQuantity(1);
    setAddedFeedback(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, initialColor]);

  const activePrice = selectedColor?.price ?? product.price;
  const activeCompareAt = selectedColor?.compareAtPrice ?? product.compareAtPrice;
  const hasDiscount = Boolean(activeCompareAt && activeCompareAt > activePrice);
  const savingsAmount = hasDiscount && activeCompareAt ? activeCompareAt - activePrice : 0;
  const onlinePaymentPrice = Math.round(activePrice * 0.9);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1500);
  };

  const handleBuyNowClick = () => {
    onBuyNow(product, selectedSize, selectedColor, quantity);
  };

  const defaultSpecs = [
    lang === 'bn'
      ? `ক্যাটাগরি: ${product.categoryBn || product.category}`
      : `Category: ${product.category}`,
    lang === 'bn' ? 'প্রিমিয়াম কোয়ালিটি চেক করা পণ্য' : 'Quality-inspected boutique product',
    lang === 'bn' ? 'ঢাকায় ১–২ দিন, সারা দেশে ২–৪ দিনে ডেলিভারি' : 'Delivery: 1–2 days Dhaka · 2–4 days Nationwide',
    lang === 'bn' ? '৭ দিনের সহজ সাইজ ও প্রোডাক্ট এক্সচেঞ্জ সুবিধা' : '7-day easy size & product exchange policy',
  ];

  const specs = product.specs && product.specs.length > 0 ? product.specs : defaultSpecs;

  const zoneSummary = deliverySettings.zones
    .slice(0, 3)
    .map((z) => `${z.name} ৳${z.charge}`)
    .join(' · ');

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToShop}
          className="h-10 px-4 inline-flex items-center gap-2 rounded-lg border border-[#E2D9D2] bg-white text-sm font-medium text-[#1C1C1C] hover:border-[#189AB4] hover:text-[#147E93] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'bn' ? 'শপে ফিরে যান' : 'Back to Shop'}</span>
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[#736963]">
          <button
            type="button"
            onClick={onBackToShop}
            className="hover:text-[#1C1C1C] transition-colors cursor-pointer"
          >
            {lang === 'bn' ? 'হোম' : 'Shop'}
          </button>
          <span aria-hidden="true">/</span>
          <span>{lang === 'bn' ? product.categoryBn || product.category : product.category}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#1C1C1C] font-medium truncate max-w-[220px]">
            {lang === 'bn' ? product.nameBn || product.name : product.name}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Large Product Image Gallery / Preview */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
         <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E2D9D2] bg-[#F3EFEA] shadow-sm">
            <ProductVisual
              type={product.visualType}
              colorHex={selectedColor?.hex || '#D8C7B4'}
              imageUrl={selectedColor?.imageUrl || product.imageUrl}
              alt={`${product.name} — ${selectedColor?.name || ''}`}
            />
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {product.colors.map((color) => {
              const active = color.name === selectedColor?.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`group rounded-xl overflow-hidden border text-left transition-all cursor-pointer bg-white ${
                    active
                      ? 'border-[#189AB4] ring-2 ring-[#189AB4]/25'
                      : 'border-[#E7DFD9] hover:border-[#D2998C]'
                  }`}
                >
               <div className="aspect-[4/3] w-full bg-[#F3EFEA]">
                    <ProductVisual
                      type={product.visualType}
                      colorHex={color.hex}
                      imageUrl={color.imageUrl || product.imageUrl}
                      alt={color.name}
                    />
                  </div>
                  <div className="px-2.5 py-1.5 flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-[11px] font-medium text-[#1C1C1C] truncate">
                      {lang === 'bn' ? color.nameBn || color.name : color.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Contiguous Purchase & Specification Module */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E2D9D2] p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#736963]">
              <span className="uppercase tracking-wider font-semibold text-[#147E93]">
                {lang === 'bn' ? product.categoryBn || product.category : product.category}
              </span>
              {product.tag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#A86254]">{product.tag}</span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#1C1C1C] leading-tight">
              {lang === 'bn' ? product.nameBn || product.name : product.name}
            </h1>

            <div className="mt-4 pb-5 border-b border-[#EFE8E1]">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-bold text-[#189AB4] tabular-nums">
                  ৳{activePrice.toLocaleString('en-US')}
                </span>
                {hasDiscount && activeCompareAt && (
                  <span className="text-lg text-[#8A807A] line-through tabular-nums">
                    ৳{activeCompareAt.toLocaleString('en-US')}
                  </span>
                )}
                {savingsAmount > 0 && (
                  <span className="text-xs font-semibold text-[#9B5548] tabular-nums">
                    Save ৳{savingsAmount.toLocaleString('en-US')}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs text-[#665E5A] tabular-nums">
                {lang === 'bn'
                  ? `অনলাইন পেমেন্টে মূল্য: ৳${onlinePaymentPrice.toLocaleString('en-US')} (১০% ডিসকাউন্ট)`
                  : `With Online Payment (10% off): ৳${onlinePaymentPrice.toLocaleString('en-US')}`}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#736963] mb-2">
              {lang === 'bn' ? 'পণ্যের বিবরণ' : 'Description'}
            </h2>
           <p className="text-sm sm:text-[15px] leading-relaxed text-[#4F4743] whitespace-pre-line">
              {lang === 'bn' ? product.descriptionBn || product.description : product.description}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-xs font-semibold text-[#1C1C1C]">
                {lang === 'bn' ? 'রঙ নির্বাচন করুন:' : 'Select Color:'}{' '}
                <span className="font-normal text-[#665E5A]">
                  {lang === 'bn' ? selectedColor?.nameBn || selectedColor?.name : selectedColor?.name}
                </span>
              </p>
              {selectedColor?.price && (
                <span className="text-xs font-medium text-[#147E93] tabular-nums">
                  ৳{selectedColor.price.toLocaleString('en-US')}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((color) => {
                const active = color.name === selectedColor?.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`h-10 px-3 inline-flex items-center gap-2 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? 'border-[#1C1C1C] bg-[#FAF7F5] text-[#1C1C1C] ring-2 ring-[#189AB4]/20'
                        : 'border-[#E2D9D2] bg-white text-[#574F4A] hover:border-[#D2998C]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{lang === 'bn' ? color.nameBn || color.name : color.name}</span>
                    {color.price && (
                      <span className="text-[11px] text-[#736963] tabular-nums">
                        · ৳{color.price.toLocaleString('en-US')}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#1C1C1C] mb-2.5">
              {lang === 'bn' ? 'সাইজ / অপশন নির্বাচন করুন' : 'Select Size / Option'}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-10 min-w-12 px-4 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#189AB4] bg-[#189AB4]/10 text-[#137A8F]'
                        : 'border-[#E2D9D2] bg-white text-[#1C1C1C] hover:border-[#1C1C1C]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center justify-between border border-[#E2D9D2] rounded-lg bg-[#FAF7F5] h-12 px-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#1C1C1C] hover:text-[#189AB4] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#1C1C1C] hover:text-[#189AB4] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 h-12 px-5 inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#189AB4] text-white'
                    : 'bg-[#1C1C1C] text-[#FAF7F5] hover:bg-[#32302F]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'ব্যাগে যোগ হয়েছে' : 'Added to Cart'}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#D2998C]" />
                    <span>{lang === 'bn' ? 'ব্যাগে যোগ করুন' : 'Add to Cart'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuyNowClick}
                className="flex-1 h-12 px-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#189AB4] text-white text-sm font-semibold hover:bg-[#137E94] active:scale-[0.99] transition-all cursor-pointer"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'bn' ? 'এখনই অর্ডার করুন' : 'Buy Now'} · ৳
                  {(activePrice * quantity).toLocaleString('en-US')}
                </span>
              </button>
            </div>

            <div className="pt-1 text-center sm:text-right">
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#137A8F] bg-[#189AB4]/10 px-3 py-1.5 rounded-md">
                <span>অনলাইন পেমেন্টে ১০% ডিসকাউন্ট</span>
                <span className="text-[#574F4A] font-normal">
                  (10% discount on online payment)
                </span>
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-[#EFE8E1] space-y-4">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#736963] mb-2.5">
                {lang === 'bn' ? 'পণ্যের বৈশিষ্ট্য' : 'Specifications & Highlights'}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#4F4743]">
                {specs.map((spec, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#189AB4] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#F1EAE4] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#574F4A]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#189AB4] shrink-0" />
                <span className="tabular-nums">{zoneSummary}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#189AB4] shrink-0" />
                <span>Cash on Delivery & Online Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

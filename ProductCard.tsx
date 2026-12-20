import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { LanguageMode, Product, ProductColor } from './shopTypes';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  lang: LanguageMode;
  onOpenDetails: (product: Product, selectedColor: ProductColor) => void;
  onAddToCart: (product: Product, size: string, color: ProductColor, quantity?: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  onOpenDetails,
  onAddToCart,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedColor(product.colors[0]);
  }, [product]);

  const activePrice = selectedColor?.price ?? product.price;
  const activeCompareAt = selectedColor?.compareAtPrice ?? product.compareAtPrice;

  const handleAdd = () => {
    onAddToCart(product, product.sizes[0] || 'Standard', selectedColor, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-[#E7DFD9] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(28,28,28,0.07)]">
      {/* Studio Image Stage */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFEA]">
        <button
          type="button"
          onClick={() => onOpenDetails(product, selectedColor)}
          className="w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#189AB4] cursor-pointer"
          aria-label={`View details for ${product.name}`}
        >
         <ProductVisual
            type={product.visualType}
            colorHex={selectedColor?.hex || '#D8C7B4'}
            imageUrl={selectedColor?.imageUrl || product.imageUrl}
            alt={product.name}
            className="group-hover:scale-[1.03] transition-transform duration-300"
          />
        </button>

        <button
          type="button"
          onClick={() => onOpenDetails(product, selectedColor)}
          className="absolute bottom-3 right-3 h-8 px-2.5 inline-flex items-center gap-1 rounded-md bg-white/95 border border-[#E2D9D2] text-xs font-medium text-[#1C1C1C] shadow-sm opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 hover:border-[#189AB4] hover:text-[#147E93] cursor-pointer"
        >
          <span>{lang === 'bn' ? 'বিস্তারিত দেখুন' : 'View Details'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#736963]">
          <span className="uppercase tracking-wider font-medium">
            {lang === 'bn' ? product.categoryBn || product.category : product.category}
          </span>
          {product.tag && (
            <span className="text-[#147E93] font-medium whitespace-nowrap">{product.tag}</span>
          )}
        </div>

        <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#1C1C1C] line-clamp-2">
          <button
            type="button"
            onClick={() => onOpenDetails(product, selectedColor)}
            className="text-left hover:text-[#147E93] transition-colors cursor-pointer"
          >
            {lang === 'bn' ? product.nameBn || product.name : product.name}
          </button>
        </h3>

        {/* Color Swatches */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label="Color options">
            {product.colors.map((color) => {
              const active = color.name === selectedColor?.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  title={lang === 'bn' ? color.nameBn || color.name : color.name}
                  aria-label={`Select color ${color.name}`}
                  aria-pressed={active}
                  className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                    active
                      ? 'border-[#1C1C1C] ring-2 ring-[#189AB4]/50 scale-110'
                      : 'border-[#CFC6BE] hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
          <span className="text-xs text-[#736963] truncate">
            {lang === 'bn' ? selectedColor?.nameBn || selectedColor?.name : selectedColor?.name}
          </span>
        </div>

        {/* Dynamic Price & Add to Cart Footer */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#F1EAE4]">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-bold text-[#1C1C1C] tabular-nums">
              ৳{activePrice.toLocaleString('en-US')}
            </span>
            {activeCompareAt && activeCompareAt > activePrice && (
              <span className="text-xs text-[#8A807A] line-through tabular-nums">
                ৳{activeCompareAt.toLocaleString('en-US')}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#189AB4] ${
              justAdded
                ? 'bg-[#189AB4] text-white'
                : 'bg-[#1C1C1C] text-[#FAF7F5] hover:bg-[#189AB4]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'bn' ? 'যুক্ত হয়েছে' : 'Added'}</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ব্যাগে যোগ করুন' : 'Add to Cart'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

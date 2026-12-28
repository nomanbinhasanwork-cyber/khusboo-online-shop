import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, SearchX } from 'lucide-react';
import { AdminPanel, AdminSignInModal, ALLOWED_ADMIN_EMAIL } from './AdminPanel';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';
import { ProductCard } from './ProductCard';
import { ProductDetailsPage } from './ProductDetailsPage';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_DELIVERY_SETTINGS,
  DEFAULT_PAYMENT_METHODS,
  DEFAULT_PRODUCTS,
} from './shopData';
import {
  CartItem,
  CategoryItem,
  DeliverySettings,
  FilterCategory,
  LanguageMode,
  OrderRecord,
  PaymentMethod,
  PaymentMethodConfig,
  Product,
  ProductColor,
  SortOption,
} from './shopTypes';

const SUPABASE_URL = 'https://wntlmwkzouquhokjzxuy.supabase.co';
const SUPABASE_KEY = 'sb_publishable_DLVgXsfQ_FjgxNgd4BcAzA_Sky00WhG';

const CART_STORAGE_KEY = 'khusboo_online_shop_cart_v2';
const CATEGORIES_STORAGE_KEY = 'khusboo_online_shop_categories_v1';
const PRODUCTS_STORAGE_KEY = 'khusboo_online_shop_products_v1';
const PAYMENT_METHODS_STORAGE_KEY = 'khusboo_online_shop_payment_methods_v1';
const DELIVERY_SETTINGS_STORAGE_KEY = 'khusboo_online_shop_delivery_settings_v1';
const ORDERS_STORAGE_KEY = 'khusboo_online_shop_orders_v1';
const ADMIN_SESSION_KEY = 'khusboo_online_shop_admin_email_v1';

async function fetchCloudState(): Promise<Record<string, unknown>> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/store_state?select=key,value`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });
    if (!res.ok) return {};
    const rows = (await res.json()) as Array<{ key: string; value: unknown }>;
    const map: Record<string, unknown> = {};
    for (const row of rows) {
      map[row.key] = row.value;
    }
    return map;
  } catch {
    return {};
  }
}

async function saveCloudKey(key: string, value: unknown): Promise<void> {
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/store_state?on_conflict=key`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify([
        {
          key,
          value,
          updated_at: new Date().toISOString(),
        },
      ]),
    });
  } catch {
    // Ignore transient network errors
  }
}

export default function App() {
  const [categories, setCategories] = useState<CategoryItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CATEGORIES_STORAGE_KEY);
      const parsed = saved ? (JSON.parse(saved) as CategoryItem[]) : null;
      return parsed && parsed.length > 0 ? parsed : DEFAULT_CATEGORIES;
    } catch {
      return DEFAULT_CATEGORIES;
    }
  });

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
      const parsed = saved ? (JSON.parse(saved) as Product[]) : null;
      return parsed && parsed.length > 0 ? parsed : DEFAULT_PRODUCTS;
    } catch {
      return DEFAULT_PRODUCTS;
    }
  });

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodConfig[]>(() => {
    try {
      const saved = window.localStorage.getItem(PAYMENT_METHODS_STORAGE_KEY);
      const parsed = saved ? (JSON.parse(saved) as PaymentMethodConfig[]) : null;
      return parsed && parsed.length > 0 ? parsed : DEFAULT_PAYMENT_METHODS;
    } catch {
      return DEFAULT_PAYMENT_METHODS;
    }
  });

  const [deliverySettings, setDeliverySettings] = useState<DeliverySettings>(() => {
    try {
      const saved = window.localStorage.getItem(DELIVERY_SETTINGS_STORAGE_KEY);
      const parsed = saved ? (JSON.parse(saved) as DeliverySettings) : null;
      return parsed && Array.isArray(parsed.zones) && parsed.zones.length > 0
        ? parsed
        : DEFAULT_DELIVERY_SETTINGS;
    } catch {
      return DEFAULT_DELIVERY_SETTINGS;
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const isCloudHydrated = useRef(false);

  useEffect(() => {
    let active = true;
    fetchCloudState().then((cloud) => {
      if (!active) return;
      if (Array.isArray(cloud.categories) && cloud.categories.length > 0) {
        setCategories(cloud.categories as CategoryItem[]);
      }
      if (Array.isArray(cloud.products) && cloud.products.length > 0) {
        setProducts(cloud.products as Product[]);
      }
      if (Array.isArray(cloud.payment_methods) && cloud.payment_methods.length > 0) {
        setPaymentMethods(cloud.payment_methods as PaymentMethodConfig[]);
      }
      if (
        cloud.delivery_settings &&
        typeof cloud.delivery_settings === 'object' &&
        Array.isArray((cloud.delivery_settings as DeliverySettings).zones) &&
        (cloud.delivery_settings as DeliverySettings).zones.length > 0
      ) {
        setDeliverySettings(cloud.delivery_settings as DeliverySettings);
      }
      if (Array.isArray(cloud.orders)) {
        setOrders(cloud.orders as OrderRecord[]);
      }
      isCloudHydrated.current = true;
    });
    return () => {
      active = false;
    };
  }, []);

  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [lang, setLang] = useState<LanguageMode>('en');
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    deliverySettings.zones[0]?.id || 'inside-dhaka'
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState<'cart' | 'checkout'>('cart');

  const [viewMode, setViewMode] = useState<'shop' | 'details' | 'admin'>('shop');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedInitialColor, setSelectedInitialColor] = useState<ProductColor | undefined>(
    undefined
  );

  const [adminEmail, setAdminEmail] = useState<string | null>(() => {
    try {
      const saved = window.localStorage.getItem(ADMIN_SESSION_KEY);
      return saved === ALLOWED_ADMIN_EMAIL ? saved : null;
    } catch {
      return null;
    }
  });
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
    } catch {
      // Ignore storage quota errors
    }
    if (isCloudHydrated.current) {
      saveCloudKey('categories', categories);
    }
  }, [categories]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
    if (isCloudHydrated.current) {
      saveCloudKey('products', products);
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PAYMENT_METHODS_STORAGE_KEY,
        JSON.stringify(paymentMethods)
      );
    } catch {
      // Ignore storage quota errors
    }
    if (isCloudHydrated.current) {
      saveCloudKey('payment_methods', paymentMethods);
    }
  }, [paymentMethods]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        DELIVERY_SETTINGS_STORAGE_KEY,
        JSON.stringify(deliverySettings)
      );
    } catch {
      // Ignore storage quota errors
    }
    if (isCloudHydrated.current) {
      saveCloudKey('delivery_settings', deliverySettings);
    }
    if (!deliverySettings.zones.some((z) => z.id === selectedZoneId)) {
      setSelectedZoneId(deliverySettings.zones[0]?.id || '');
    }
  }, [deliverySettings, selectedZoneId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
    if (isCloudHydrated.current) {
      saveCloudKey('orders', orders);
    }
  }, [orders]);

  const activeCategoryExists =
    activeCategory === 'All' || categories.some((c) => c.name === activeCategory);
  const effectiveCategory = activeCategoryExists ? activeCategory : 'All';

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = products.filter((product) => {
      const categoryMatches =
        effectiveCategory === 'All' || product.category === effectiveCategory;
      if (!categoryMatches) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.nameBn.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.categoryBn.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    return matched;
  }, [products, effectiveCategory, searchQuery, sortBy]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) || null,
    [products, selectedProductId]
  );

  const handleAddToCart = (
    product: Product,
    size: string,
    color: ProductColor,
    quantity = 1
  ) => {
    const unitPrice = color.price ?? product.price;
    const unitCompareAt = color.compareAtPrice ?? product.compareAtPrice;
    const key = `${product.id}__${size}__${color.name}__${unitPrice}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          nameBn: product.nameBn,
          category: product.category,
          price: unitPrice,
          compareAtPrice: unitCompareAt,
          size,
          color,
          quantity,
          visualType: product.visualType,
          imageUrl: product.imageUrl,
        },
      ];
    });
  };

  const handleBuyNow = (
    product: Product,
    size: string,
    color: ProductColor,
    quantity = 1
  ) => {
    handleAddToCart(product, size, color, quantity);
    setCartInitialStep('checkout');
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      saveCloudKey('orders', next);
      return next;
    });
    setCartItems([]);
  };

  const handleUpdateOrder = (orderNumber: string, patch: Partial<OrderRecord>) => {
    setOrders((prev) => {
      const next = prev.map((ord) =>
        ord.orderNumber === orderNumber ? { ...ord, ...patch } : ord
      );
      saveCloudKey('orders', next);
      return next;
    });
  };

  const handleOpenProductDetails = (product: Product, color: ProductColor) => {
    setSelectedProductId(product.id);
    setSelectedInitialColor(color);
    setViewMode('details');
  };

  const scrollToCatalog = () => {
    setViewMode('shop');
    window.setTimeout(() => {
      const el = document.getElementById('catalog');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleOpenAdminFromFooter = () => {
    if (adminEmail === ALLOWED_ADMIN_EMAIL) {
      setViewMode('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsAdminModalOpen(true);
    }
  };

  const handleAdminSignInSuccess = (email: string) => {
    setAdminEmail(email);
    try {
      window.localStorage.setItem(ADMIN_SESSION_KEY, email);
    } catch {
      // Ignore storage error
    }
    setIsAdminModalOpen(false);
    setViewMode('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminSignOut = () => {
    setAdminEmail(null);
    try {
      window.localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage error
    }
    setViewMode('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDefaults = () => {
    setCategories(DEFAULT_CATEGORIES);
    setProducts(DEFAULT_PRODUCTS);
    setPaymentMethods(DEFAULT_PAYMENT_METHODS);
    setDeliverySettings(DEFAULT_DELIVERY_SETTINGS);
    setActiveCategory('All');
    saveCloudKey('categories', DEFAULT_CATEGORIES);
    saveCloudKey('products', DEFAULT_PRODUCTS);
    saveCloudKey('payment_methods', DEFAULT_PAYMENT_METHODS);
    saveCloudKey('delivery_settings', DEFAULT_DELIVERY_SETTINGS);
  };

  const activeCategoryObj = categories.find((c) => c.name === effectiveCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F5] text-[#1C1C1C]">
      <Header
        categories={categories}
        activeCategory={effectiveCategory}
        onSelectCategory={setActiveCategory}
        onGoHome={() => setViewMode('shop')}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim().length > 0 && viewMode !== 'shop') {
            setViewMode('shop');
          }
        }}
        cartCount={totalCartCount}
        onOpenCart={() => {
          setCartInitialStep('cart');
          setIsCartOpen(true);
        }}
        lang={lang}
      />

      <main className="flex-1">
        {viewMode === 'admin' && adminEmail === ALLOWED_ADMIN_EMAIL ? (
          <AdminPanel
            adminEmail={adminEmail}
            categories={categories}
            products={products}
            paymentMethods={paymentMethods}
            deliverySettings={deliverySettings}
            orders={orders}
            onSaveCategories={(next) => {
              setCategories(next);
              saveCloudKey('categories', next);
            }}
            onSaveProducts={(next) => {
              setProducts(next);
              saveCloudKey('products', next);
            }}
            onSavePaymentMethods={(next) => {
              setPaymentMethods(next);
              saveCloudKey('payment_methods', next);
            }}
            onSaveDeliverySettings={(next) => {
              setDeliverySettings(next);
              saveCloudKey('delivery_settings', next);
            }}
            onUpdateOrder={handleUpdateOrder}
            onResetDefaults={handleResetDefaults}
            onBackToShop={() => {
              setViewMode('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSignOut={handleAdminSignOut}
          />
        ) : viewMode === 'details' && selectedProduct ? (
          <ProductDetailsPage
            product={selectedProduct}
            initialColor={selectedInitialColor}
            deliverySettings={deliverySettings}
            lang={lang}
            onBackToShop={() => {
              setViewMode('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
          />
        ) : (
          <>
            <Hero
              categories={categories}
              deliverySettings={deliverySettings}
              onShopNow={scrollToCatalog}
              onSelectCategory={setActiveCategory}
              lang={lang}
            />

            <section
              id="catalog"
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E7DFD9]">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#736963]">
                    {lang === 'bn' ? 'আমাদের সংগ্রহ' : 'Curated Collection'}
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#1C1C1C]">
                    {effectiveCategory === 'All'
                      ? lang === 'bn'
                        ? 'সকল পছন্দের পণ্য'
                        : 'Featured Essentials'
                      : lang === 'bn'
                        ? activeCategoryObj?.nameBn || effectiveCategory
                        : effectiveCategory}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="inline-flex items-center p-1 rounded-lg bg-[#EFE9E3] border border-[#E2D9D2]"
                    role="group"
                    aria-label="Language toggle"
                  >
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        lang === 'en'
                          ? 'bg-white text-[#1C1C1C] shadow-xs'
                          : 'text-[#665E5A] hover:text-[#1C1C1C]'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('bn')}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        lang === 'bn'
                          ? 'bg-white text-[#1C1C1C] shadow-xs'
                          : 'text-[#665E5A] hover:text-[#1C1C1C]'
                      }`}
                    >
                      বাংলা
                    </button>
                  </div>

                  <div className="relative inline-flex items-center">
                    <ArrowUpDown
                      className="w-3.5 h-3.5 text-[#736963] absolute left-3 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      aria-label="Sort products"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="h-9 pl-8 pr-7 text-xs font-medium bg-white border border-[#E2D9D2] rounded-lg text-[#1C1C1C] focus:outline-none focus:border-[#189AB4] cursor-pointer"
                    >
                      <option value="featured">
                        {lang === 'bn' ? 'জনপ্রিয়তা অনুযায়ী' : 'Sort: Featured'}
                      </option>
                      <option value="price-asc">
                        {lang === 'bn' ? 'কম থেকে বেশি দাম' : 'Price: Low to High'}
                      </option>
                      <option value="price-desc">
                        {lang === 'bn' ? 'বেশি থেকে কম দাম' : 'Price: High to Low'}
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div
                  className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
                  role="tablist"
                  aria-label="Filter by category"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={effectiveCategory === 'All'}
                    onClick={() => setActiveCategory('All')}
                    className={`h-9 px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                      effectiveCategory === 'All'
                        ? 'bg-[#1C1C1C] text-[#FAF7F5] shadow-xs'
                        : 'bg-white border border-[#E2D9D2] text-[#574F4A] hover:border-[#D2998C] hover:text-[#1C1C1C]'
                    }`}
                  >
                    {lang === 'bn' ? 'সব পণ্য' : 'All'}
                  </button>

                  {categories.map((cat) => {
                    const active = effectiveCategory === cat.name;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(cat.name)}
                        className={`h-9 px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#1C1C1C] text-[#FAF7F5] shadow-xs'
                            : 'bg-white border border-[#E2D9D2] text-[#574F4A] hover:border-[#D2998C] hover:text-[#1C1C1C]'
                        }`}
                      >
                        {lang === 'bn' ? cat.nameBn || cat.name : cat.name}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-[#736963] tabular-nums shrink-0">
                  {lang === 'bn'
                    ? `${filteredProducts.length}টি পণ্য দেখাচ্ছে`
                    : `Showing ${filteredProducts.length} of ${products.length} items`}
                </p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      lang={lang}
                      onOpenDetails={handleOpenProductDetails}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-10 py-14 px-6 bg-white rounded-2xl border border-[#E7DFD9] text-center">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-[#FAF7F5] border border-[#E7DFD9] flex items-center justify-center mb-3">
                    <SearchX className="w-5 h-5 text-[#D2998C]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#1C1C1C]">
                    {lang === 'bn' ? 'কোনো পণ্য পাওয়া যায়নি' : 'No matching products found'}
                  </h3>
                  <p className="mt-1 text-sm text-[#665E5A]">
                    {lang === 'bn'
                      ? 'অন্য নাম বা ক্যাটাগরি দিয়ে আবার চেষ্টা করুন।'
                      : 'Try clearing your search or switching back to all categories.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('All');
                    }}
                    className="mt-4 h-9 px-4 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] transition-colors cursor-pointer"
                  >
                    {lang === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}
                  </button>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer
        categories={categories}
        deliverySettings={deliverySettings}
        onSelectCategory={setActiveCategory}
        onGoHome={() => setViewMode('shop')}
        onOpenAdminSignIn={handleOpenAdminFromFooter}
        isAdminSignedIn={adminEmail === ALLOWED_ADMIN_EMAIL}
        lang={lang}
      />

      <AdminSignInModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSuccess={handleAdminSignInSuccess}
      />

      <CartDrawer
        isOpen={isCartOpen}
        initialStep={cartInitialStep}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        deliverySettings={deliverySettings}
        selectedZoneId={selectedZoneId}
        onChangeZoneId={setSelectedZoneId}
        paymentMethods={paymentMethods}
        paymentMethod={paymentMethod}
        onChangePaymentMethod={setPaymentMethod}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        lang={lang}
      />
    </div>
  );
}

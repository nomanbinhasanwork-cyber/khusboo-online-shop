import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ClipboardList,
  Code2,
  Copy,
  CreditCard,
  Download,
  Edit3,
  FolderArchive,
  Layers,
  LogOut,
  MessageCircle,
  Package,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Truck,
  Upload,
  X,
} from 'lucide-react';
import {
  CategoryItem,
  CourierService,
  DeliverySettings,
  DeliveryZoneConfig,
  OrderPaymentStatus,
  OrderRecord,
  OrderStatus,
  PaymentMethodConfig,
  Product,
  ProductColor,
  ProductVisualType,
} from './shopTypes';
import { ProductVisual } from './ProductVisual';
import { getFlatExportFiles } from './sourceRegistry';
import { buildFlatZipBlob } from './zipBuilder';

export const ALLOWED_ADMIN_EMAIL = 'nomanbinhasan.work@gmail.com';

const VISUAL_TYPES: ProductVisualType[] = [
  'overshirt',
  'midi-dress',
  'oxford-shirt',
  'lounge-trousers',
  'fleece-hoodie',
  'cable-sweater',
  'beanie-scarf',
  'puffer-jacket',
  'glow-serum',
  'foam-cleanser',
  'uv-sunscreen',
  'barrier-cream',
  'anc-earbuds',
  'desk-lamp',
  'mini-fan',
  'desk-organizer',
];

const ORDER_STATUSES: OrderStatus[] = [
  'Pending Verification',
  'Payment Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const PAYMENT_STATUSES: OrderPaymentStatus[] = [
  'Unpaid',
  'Pending Verification',
  'Verified',
];

const COURIER_SERVICES: CourierService[] = [
  'Steadfast',
  'Pathao',
  'RedX',
  'Sundarban',
  'Other',
];

function formatWaBdPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('880')) return digits;
  if (digits.startsWith('0')) return `88${digits}`;
  return `88${digits}`;
}

interface AdminSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string) => void;
}

export const AdminSignInModal: React.FC<AdminSignInModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (normalized !== ALLOWED_ADMIN_EMAIL) {
      setError(
        `Access Denied: "${email.trim() || 'empty'}" is not authorized. Only ${ALLOWED_ADMIN_EMAIL} can access the Admin Panel.`
      );
      return;
    }
    setError('');
    setEmail('');
    onSuccess(normalized);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1C1C]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-signin-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF7F5] rounded-2xl border border-[#E2D9D2] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#E7DFD9] flex items-center justify-between">
          <h2 id="admin-signin-title" className="font-display text-lg font-bold text-[#1C1C1C]">
            Admin Sign In
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E2D9D2] text-[#1C1C1C] hover:border-[#1C1C1C] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs leading-relaxed text-[#574F4A]">
            Restricted storefront management for{' '}
            <span className="font-semibold text-[#1C1C1C]">KHUSBOO ONLINE SHOP</span>. Enter the
            authorized administrator email to manage orders, payment settings, delivery zones,
            products, and source code.
          </p>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#FDF2F0] border border-[#E5B8B0] flex items-start gap-2 text-xs font-medium text-[#9A2E24]"
            >
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email-input"
              className="block text-xs font-semibold text-[#1C1C1C] mb-1.5"
            >
              Administrator Email *
            </label>
            <input
              id="admin-email-input"
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter email address"
              className="w-full h-10 px-3 text-sm bg-white border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 rounded-lg border border-[#E2D9D2] bg-white text-xs font-semibold text-[#1C1C1C] hover:border-[#1C1C1C] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 px-5 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] transition-colors cursor-pointer"
            >
              Sign In to Admin Panel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface AdminPanelProps {
  adminEmail: string;
  categories: CategoryItem[];
  products: Product[];
  paymentMethods: PaymentMethodConfig[];
  deliverySettings: DeliverySettings;
  orders: OrderRecord[];
  onSaveCategories: (cats: CategoryItem[]) => void;
  onSaveProducts: (prods: Product[]) => void;
  onSavePaymentMethods: (methods: PaymentMethodConfig[]) => void;
  onSaveDeliverySettings: (settings: DeliverySettings) => void;
  onUpdateOrder: (orderNumber: string, patch: Partial<OrderRecord>) => void;
  onResetDefaults: () => void;
  onBackToShop: () => void;
  onSignOut: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  adminEmail,
  categories,
  products,
  paymentMethods,
  deliverySettings,
  orders,
  onSaveCategories,
  onSaveProducts,
  onSavePaymentMethods,
  onSaveDeliverySettings,
  onUpdateOrder,
  onResetDefaults,
  onBackToShop,
  onSignOut,
}) => {
  const [activeTab, setActiveTab] = useState<
    'orders' | 'products' | 'categories' | 'payments' | 'delivery' | 'source'
  >('orders');

  // --- Orders Filter ---
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('All');

  // --- Category Manager State ---
  const [newCatName, setNewCatName] = useState('');
  const [newCatNameBn, setNewCatNameBn] = useState('');
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editCatName, setEditCatName] = useState('');
  const [editCatNameBn, setEditCatNameBn] = useState('');
  const [catNotice, setCatNotice] = useState('');

  // --- Product Manager State ---
  const [productSearch, setProductSearch] = useState('');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);

  const [pName, setPName] = useState('');
  const [pNameBn, setPNameBn] = useState('');
  const [pCategory, setPCategory] = useState(categories[0]?.name || 'Clothing');
  const [pTag, setPTag] = useState('');
  const [pDescription, setPDescription] = useState('');
  const [pDescriptionBn, setPDescriptionBn] = useState('');
  const [pSpecsText, setPSpecsText] = useState('');
  const [pImageUrl, setPImageUrl] = useState('');
  const [pPrice, setPPrice] = useState('1250');
  const [pComparePrice, setPComparePrice] = useState('1500');
  const [pSizesText, setPSizesText] = useState('S, M, L, XL');
  const [pVisualType, setPVisualType] = useState<ProductVisualType>('overshirt');
  const [pColors, setPColors] = useState<ProductColor[]>([
    { name: 'Warm Sand', nameBn: 'ওয়ার্ম স্যান্ড', hex: '#D8C7B4', imageUrl: '' },
  ]);
  const [productFormError, setProductFormError] = useState('');
  const [productNotice, setProductNotice] = useState('');

  // --- Payment Settings State ---
  const [showPmForm, setShowPmForm] = useState(false);
  const [editingPmId, setEditingPmId] = useState<string | null>(null);
  const [pmName, setPmName] = useState('');
  const [pmKind, setPmKind] = useState<'mobile-banking' | 'bank'>('mobile-banking');
  const [pmAccountNumber, setPmAccountNumber] = useState('');
  const [pmAccountType, setPmAccountType] = useState<'Personal' | 'Merchant' | 'Agent'>('Personal');
  const [pmBankName, setPmBankName] = useState('');
  const [pmAccountHolder, setPmAccountHolder] = useState('KHUSBOO ONLINE SHOP');
  const [pmBranch, setPmBranch] = useState('');
  const [pmRouting, setPmRouting] = useState('');
  const [pmInstructions, setPmInstructions] = useState('');
  const [pmNotice, setPmNotice] = useState('');

  // --- Delivery Settings State ---
  const [newZoneName, setNewZoneName] = useState('');
  const [newZoneNameBn, setNewZoneNameBn] = useState('');
  const [newZoneCharge, setNewZoneCharge] = useState('120');
  const [newZoneDays, setNewZoneDays] = useState('2–3 days');
  const [editingZoneId, setEditingZoneId] = useState<string | null>(null);
  const [editZoneName, setEditZoneName] = useState('');
  const [editZoneCharge, setEditZoneCharge] = useState('');
  const [editZoneDays, setEditZoneDays] = useState('');
  const [deliveryNotice, setDeliveryNotice] = useState('');

  // --- Source Code Viewer State ---
  const exportFiles = useMemo(
    () =>
      getFlatExportFiles(
        categories,
        products,
        paymentMethods,
        deliverySettings
      ),
    [categories, products, paymentMethods, deliverySettings]
  );
  const [selectedFilename, setSelectedFilename] = useState('shopData.ts');
  const [copiedFile, setCopiedFile] = useState(false);

  const selectedExportFile =
    exportFiles.find((f) => f.filename === selectedFilename) || exportFiles[0];

  // --- Build Store Payment Summary for WhatsApp Payment Reminders ---
  const activePaymentText = useMemo(() => {
    const active = paymentMethods.filter((m) => m.active);
    if (active.length === 0) return 'Call 01997657373 for payment details.';
    return active
      .map((m) =>
        m.kind === 'bank'
          ? `• ${m.name} (${m.bankName || ''}): A/C ${m.accountNumber} (${m.accountHolderName || ''})`
          : `• ${m.name} (${m.accountType || 'Personal'}): ${m.accountNumber}`
      )
      .join('\n');
  }, [paymentMethods]);

  // --- Category Handlers ---
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCatName.trim();
    if (!trimmed) return;
    if (categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      setCatNotice(`Category "${trimmed}" already exists.`);
      return;
    }
    const created: CategoryItem = {
      id: `cat-${Date.now()}`,
      name: trimmed,
      nameBn: newCatNameBn.trim() || trimmed,
    };
    onSaveCategories([...categories, created]);
    setNewCatName('');
    setNewCatNameBn('');
    setCatNotice(`Added category "${created.name}".`);
  };

  const handleStartEditCat = (cat: CategoryItem) => {
    setEditingCatId(cat.id);
    setEditCatName(cat.name);
    setEditCatNameBn(cat.nameBn);
  };

  const handleSaveEditCat = (cat: CategoryItem) => {
    const trimmed = editCatName.trim();
    if (!trimmed) return;
    const oldName = cat.name;
    const newBn = editCatNameBn.trim() || trimmed;

    const updatedCats = categories.map((c) =>
      c.id === cat.id ? { ...c, name: trimmed, nameBn: newBn } : c
    );
    onSaveCategories(updatedCats);

    if (oldName !== trimmed || cat.nameBn !== newBn) {
      const updatedProducts = products.map((p) =>
        p.category === oldName ? { ...p, category: trimmed, categoryBn: newBn } : p
      );
      onSaveProducts(updatedProducts);
    }

    setEditingCatId(null);
    setCatNotice(`Updated category "${trimmed}".`);
  };

  const handleDeleteCategory = (cat: CategoryItem) => {
    if (categories.length <= 1) {
      setCatNotice('At least one category must remain.');
      return;
    }
    const remaining = categories.filter((c) => c.id !== cat.id);
    onSaveCategories(remaining);

    const fallback = remaining[0];
    const reassigned = products.map((p) =>
      p.category === cat.name
        ? { ...p, category: fallback.name, categoryBn: fallback.nameBn }
        : p
    );
    onSaveProducts(reassigned);
    setCatNotice(`Deleted "${cat.name}". Reassigned items to "${fallback.name}".`);
  };

  // --- Product Form Handlers ---
  const openCreateProduct = () => {
    setEditingProductId(null);
    setPName('');
    setPNameBn('');
    setPCategory(categories[0]?.name || 'Clothing');
    setPTag('');
    setPDescription('');
    setPDescriptionBn('');
    setPSpecsText('Premium Boutique Quality\nNationwide Cash on Delivery');
    setPImageUrl('');
    setPPrice('1450');
    setPComparePrice('1750');
    setPSizesText('S, M, L, XL');
    setPVisualType('overshirt');
    setPColors([{ name: 'Warm Sand', nameBn: 'ওয়ার্ম স্যান্ড', hex: '#D8C7B4', imageUrl: '' }]);
    setProductFormError('');
    setShowProductForm(true);
  };

  const openEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setPName(prod.name);
    setPNameBn(prod.nameBn);
    setPCategory(prod.category);
    setPTag(prod.tag || '');
    setPDescription(prod.description);
    setPDescriptionBn(prod.descriptionBn);
    setPSpecsText((prod.specs || []).join('\n'));
    setPImageUrl(prod.imageUrl || '');
    setPPrice(String(prod.price));
    setPComparePrice(prod.compareAtPrice ? String(prod.compareAtPrice) : '');
    setPSizesText(prod.sizes.join(', '));
    setPVisualType(prod.visualType);
    setPColors(
      prod.colors.length > 0
        ? prod.colors.map((c) => ({ ...c }))
        : [{ name: 'Default', nameBn: 'ডিফল্ট', hex: '#D8C7B4' }]
    );
    setProductFormError('');
    setShowProductForm(true);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 600;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setPImageUrl(canvas.toDataURL('image/jpeg', 0.72));
        }
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddColorRow = () => {
    setPColors((prev) => [
      ...prev,
      { name: 'New Color', nameBn: 'নতুন রঙ', hex: '#189AB4', imageUrl: '' },
    ]);
  };

  const handleColorImageUpload = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 600;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          handleUpdateColorRow(index, {
            imageUrl: canvas.toDataURL('image/jpeg', 0.72),
          });
        }
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateColorRow = (index: number, patch: Partial<ProductColor>) => {
    setPColors((prev) => prev.map((c, idx) => (idx === index ? { ...c, ...patch } : c)));
  };

  const handleRemoveColorRow = (index: number) => {
    if (pColors.length <= 1) return;
    setPColors((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = pName.trim();
    const parsedPrice = Number(pPrice);
    const parsedCompare = pComparePrice.trim() ? Number(pComparePrice) : undefined;

    if (!trimmedName) {
      setProductFormError('Product Name is required.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setProductFormError('Base New Price must be a valid positive number.');
      return;
    }
    if (pColors.length === 0 || pColors.some((c) => !c.name.trim())) {
      setProductFormError('Every color variant must have a name.');
      return;
    }

    const catObj = categories.find((c) => c.name === pCategory);
    const sizes = pSizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const specs = pSpecsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const cleanedColors: ProductColor[] = pColors.map((c) => ({
      name: c.name.trim(),
      nameBn: c.nameBn.trim() || c.name.trim(),
      hex: c.hex || '#D8C7B4',
      ...(c.price && Number.isFinite(c.price) && c.price > 0 ? { price: c.price } : {}),
      ...(c.compareAtPrice &&
      Number.isFinite(c.compareAtPrice) &&
      c.compareAtPrice > 0
        ? { compareAtPrice: c.compareAtPrice }
        : {}),
      ...(c.imageUrl && c.imageUrl.trim() ? { imageUrl: c.imageUrl.trim() } : {}),
    }));

    const payload: Product = {
      id: editingProductId || `prod-${Date.now()}`,
      name: trimmedName,
      nameBn: pNameBn.trim() || trimmedName,
      category: pCategory,
      categoryBn: catObj?.nameBn || pCategory,
      price: parsedPrice,
      ...(parsedCompare && parsedCompare > 0 ? { compareAtPrice: parsedCompare } : {}),
      ...(pTag.trim() ? { tag: pTag.trim() } : {}),
      description: pDescription.trim() || 'Curated boutique item from KHUSBOO ONLINE SHOP.',
      descriptionBn:
        pDescriptionBn.trim() || pDescription.trim() || 'খুশবু অনলাইন শপের প্রিমিয়াম পণ্য।',
      ...(specs.length > 0 ? { specs } : {}),
      ...(pImageUrl.trim() ? { imageUrl: pImageUrl.trim() } : {}),
      sizes: sizes.length > 0 ? sizes : ['Standard'],
      colors: cleanedColors,
      visualType: pVisualType,
    };

    if (editingProductId) {
      onSaveProducts(products.map((p) => (p.id === editingProductId ? payload : p)));
      setProductNotice(`Updated "${payload.name}".`);
    } else {
      onSaveProducts([payload, ...products]);
      setProductNotice(`Created "${payload.name}".`);
    }

    setShowProductForm(false);
    setEditingProductId(null);
  };

  const handleDeleteProduct = (prod: Product) => {
    onSaveProducts(products.filter((p) => p.id !== prod.id));
    setProductNotice(`Deleted "${prod.name}".`);
  };

  // --- Payment Method Handlers ---
  const openCreatePaymentMethod = () => {
    setEditingPmId(null);
    setPmName('Nagad');
    setPmKind('mobile-banking');
    setPmAccountNumber('01997657373');
    setPmAccountType('Personal');
    setPmBankName('');
    setPmAccountHolder('KHUSBOO ONLINE SHOP');
    setPmBranch('');
    setPmRouting('');
    setPmInstructions('Send Money and enter your Sender Number and TrxID below.');
    setShowPmForm(true);
  };

  const openEditPaymentMethod = (m: PaymentMethodConfig) => {
    setEditingPmId(m.id);
    setPmName(m.name);
    setPmKind(m.kind);
    setPmAccountNumber(m.accountNumber);
    setPmAccountType(m.accountType || 'Personal');
    setPmBankName(m.bankName || '');
    setPmAccountHolder(m.accountHolderName || '');
    setPmBranch(m.branchName || '');
    setPmRouting(m.routingNumber || '');
    setPmInstructions(m.instructions);
    setShowPmForm(true);
  };

  const handleSavePaymentMethod = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pmName.trim() || !pmAccountNumber.trim()) return;

    const existing = paymentMethods.find((m) => m.id === editingPmId);
    const nextMethod: PaymentMethodConfig = {
      id: editingPmId || `pm-${Date.now()}`,
      name: pmName.trim(),
      kind: pmKind,
      active: existing ? existing.active : true,
      accountNumber: pmAccountNumber.trim(),
      instructions: pmInstructions.trim() || 'Enter Sender info and TrxID below.',
      ...(pmKind === 'mobile-banking'
        ? { accountType: pmAccountType }
        : {
            bankName: pmBankName.trim(),
            accountHolderName: pmAccountHolder.trim(),
            branchName: pmBranch.trim(),
            routingNumber: pmRouting.trim(),
          }),
    };

    if (editingPmId) {
      onSavePaymentMethods(
        paymentMethods.map((m) => (m.id === editingPmId ? nextMethod : m))
      );
      setPmNotice(`Updated "${nextMethod.name}".`);
    } else {
      onSavePaymentMethods([...paymentMethods, nextMethod]);
      setPmNotice(`Added "${nextMethod.name}".`);
    }

    setShowPmForm(false);
    setEditingPmId(null);
  };

  const handleTogglePaymentActive = (id: string) => {
    onSavePaymentMethods(
      paymentMethods.map((m) => (m.id === id ? { ...m, active: !m.active } : m))
    );
  };

  const handleDeletePaymentMethod = (m: PaymentMethodConfig) => {
    if (paymentMethods.length <= 1) {
      setPmNotice('At least one payment method should remain.');
      return;
    }
    onSavePaymentMethods(paymentMethods.filter((pm) => pm.id !== m.id));
    setPmNotice(`Removed "${m.name}".`);
  };

  // --- Delivery Settings Handlers ---
  const handleAddZone = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newZoneName.trim();
    const charge = Number(newZoneCharge);
    if (!trimmed || !Number.isFinite(charge) || charge < 0) return;

    const newZone: DeliveryZoneConfig = {
      id: `zone-${Date.now()}`,
      name: trimmed,
      nameBn: newZoneNameBn.trim() || trimmed,
      charge,
      estimatedDays: newZoneDays.trim() || '2–4 days',
    };

    onSaveDeliverySettings({
      ...deliverySettings,
      zones: [...deliverySettings.zones, newZone],
    });
    setNewZoneName('');
    setNewZoneNameBn('');
    setNewZoneCharge('120');
    setNewZoneDays('2–3 days');
    setDeliveryNotice(`Added delivery zone "${newZone.name}".`);
  };

  const handleStartEditZone = (zone: DeliveryZoneConfig) => {
    setEditingZoneId(zone.id);
    setEditZoneName(zone.name);
    setEditZoneCharge(String(zone.charge));
    setEditZoneDays(zone.estimatedDays);
  };

  const handleSaveEditZone = (zone: DeliveryZoneConfig) => {
    const trimmed = editZoneName.trim();
    const charge = Number(editZoneCharge);
    if (!trimmed || !Number.isFinite(charge) || charge < 0) return;

    onSaveDeliverySettings({
      ...deliverySettings,
      zones: deliverySettings.zones.map((z) =>
        z.id === zone.id
          ? {
              ...z,
              name: trimmed,
              charge,
              estimatedDays: editZoneDays.trim() || z.estimatedDays,
            }
          : z
      ),
    });
    setEditingZoneId(null);
    setDeliveryNotice(`Updated zone "${trimmed}".`);
  };

  const handleDeleteZone = (zone: DeliveryZoneConfig) => {
    if (deliverySettings.zones.length <= 1) {
      setDeliveryNotice('At least one delivery zone must remain.');
      return;
    }
    onSaveDeliverySettings({
      ...deliverySettings,
      zones: deliverySettings.zones.filter((z) => z.id !== zone.id),
    });
    setDeliveryNotice(`Removed zone "${zone.name}".`);
  };

  // --- Source Download Handlers ---
  const handleCopySource = async () => {
    try {
      await navigator.clipboard.writeText(selectedExportFile.content);
      setCopiedFile(true);
      window.setTimeout(() => setCopiedFile(false), 1500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadSingleFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAllZip = () => {
    const zipBlob = buildFlatZipBlob(
      exportFiles.map((f) => ({ name: f.filename, content: f.content }))
    );
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'khusboo-online-shop-flat.zip';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const filteredAdminProducts = products.filter((p) => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return true;
    return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
  });

  const filteredOrders = orders.filter((o) => {
    const statusOk = orderStatusFilter === 'All' || o.orderStatus === orderStatusFilter;
    if (!statusOk) return false;
    const q = orderSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.phone.toLowerCase().includes(q) ||
      (o.trxId || '').toLowerCase().includes(q)
    );
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Top Admin Header Bar */}
      <div className="bg-white rounded-2xl border border-[#E2D9D2] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#147E93]">
            Authorized Admin Dashboard · {adminEmail}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#1C1C1C]">
            KHUSBOO ONLINE SHOP — Store Manager
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToShop}
            className="h-10 px-4 inline-flex items-center gap-2 rounded-lg border border-[#E2D9D2] bg-[#FAF7F5] text-xs font-semibold text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Shop</span>
          </button>

          <button
            type="button"
            onClick={onResetDefaults}
            className="h-10 px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[#E2D9D2] bg-white text-xs font-medium text-[#574F4A] hover:border-[#D2998C] hover:text-[#1C1C1C] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="h-10 px-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-[#9A2E24] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 bg-[#EFE9E3] p-1.5 rounded-xl border border-[#E2D9D2] w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`h-9 px-3.5 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-white text-[#1C1C1C] shadow-xs'
              : 'text-[#574F4A] hover:text-[#1C1C1C]'
          }`}
        >
          <ClipboardList className="w-4 h-4 text-[#189AB4]" />
          <span>Orders ({orders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('products')}
          className={`h-9 px-3.5 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'products'
              ? 'bg-white text-[#1C1C1C] shadow-xs'
              : 'text-[#574F4A] hover:text-[#1C1C1C]'
          }`}
        >
          <Package className="w-4 h-4 text-[#189AB4]" />
          <span>Products ({products.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('categories')}
          className={`h-9 px-3.5 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'categories'
              ? 'bg-white text-[#1C1C1C] shadow-xs'
              : 'text-[#574F4A] hover:text-[#1C1C1C]'
          }`}
        >
          <Layers className="w-4 h-4 text-[#189AB4]" />
          <span>Categories ({categories.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('payments')}
          className={`h-9 px-3.5 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'payments'
              ? 'bg-white text-[#1C1C1C] shadow-xs'
              : 'text-[#574F4A] hover:text-[#1C1C1C]'
          }`}
        >
          <CreditCard className="w-4 h-4 text-[#189AB4]" />
          <span>Payment Settings</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('delivery')}
          className={`h-9 px-3.5 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'delivery'
              ? 'bg-white text-[#1C1C1C] shadow-xs'
              : 'text-[#574F4A] hover:text-[#1C1C1C]'
          }`}
        >
          <Truck className="w-4 h-4 text-[#189AB4]" />
          <span>Delivery Settings</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('source')}
          className={`h-9 px-3.5 inline-flex items-center gap-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'source'
              ? 'bg-white text-[#1C1C1C] shadow-xs'
              : 'text-[#574F4A] hover:text-[#1C1C1C]'
          }`}
        >
          <Code2 className="w-4 h-4 text-[#189AB4]" />
          <span>Download / View Source Code</span>
        </button>
      </div>

      {/* TAB: ORDERS & CUSTOMER REMINDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-[#E2D9D2] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="search"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search Order ID, name, phone, TrxID..."
                className="h-10 w-64 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
              />
              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                aria-label="Filter orders by status"
                className="h-10 px-3 text-xs font-medium bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
              >
                <option value="All">All Order Statuses</option>
                {ORDER_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-[#736963] tabular-nums">
              Showing {filteredOrders.length} of {orders.length} orders
            </p>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E2D9D2] p-12 text-center">
              <ClipboardList className="w-8 h-8 text-[#D2998C] mx-auto mb-3" />
              <p className="font-display text-lg font-semibold text-[#1C1C1C]">
                No orders placed yet
              </p>
              <p className="mt-1 text-xs text-[#665E5A]">
                Customer orders submitted at checkout (with Cash on Delivery or Online Payment TrxID)
                will appear here with full verification and WhatsApp reminder tools.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => {
                const waPhone = formatWaBdPhone(order.phone);
                const paymentReminderMsg = [
                  `Assalamu Alaikum ${order.customerName},`,
                  `This is a polite payment reminder from KHUSBOO ONLINE SHOP regarding your Order #${order.orderNumber}.`,
                  `Payable Amount: ৳${order.total.toLocaleString('en-US')}`,
                  order.paymentType === 'online' && order.trxId
                    ? `Submitted TrxID: ${order.trxId} (${order.paymentMethodName}) — Current Status: ${order.paymentStatus}.`
                    : `Payment Option: ${order.paymentMethodName}. If you would like to pay online (10% discount applies), you may use:`,
                  activePaymentText,
                  `Thank you for shopping with KHUSBOO ONLINE SHOP! Call 01997657373 for assistance.`,
                ].join('\n\n');

                const deliveryUpdateMsg = [
                  `Assalamu Alaikum ${order.customerName},`,
                  `Order Update from KHUSBOO ONLINE SHOP for Order #${order.orderNumber}:`,
                  `Current Status: ${order.orderStatus}`,
                  `Delivery Zone: ${order.deliveryZoneName}`,
                  order.courierService ? `Courier Service: ${order.courierService}` : '',
                  order.trackingId ? `Tracking ID / Link: ${order.trackingId}` : '',
                  `Total Payable: ৳${order.total.toLocaleString('en-US')} (${order.paymentStatus})`,
                  `Thank you for choosing KHUSBOO ONLINE SHOP!`,
                ]
                  .filter(Boolean)
                  .join('\n');

                return (
                  <div
                    key={order.orderNumber}
                    className="bg-white rounded-2xl border border-[#E2D9D2] p-5 space-y-4"
                  >
                    {/* Order Top Summary */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[#EFE8E1]">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-sm text-[#1C1C1C] tabular-nums">
                            #{order.orderNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#736963]">{order.placedAt}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#147E93]">
                            {order.orderStatus}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#1C1C1C]">
                          {order.customerName} ·{' '}
                          <a
                            href={`tel:${order.phone}`}
                            className="text-[#147E93] underline tabular-nums"
                          >
                            {order.phone}
                          </a>
                        </p>
                        <p className="text-xs text-[#574F4A]">
                          {order.districtThana} ({order.deliveryZoneName}) — {order.address}
                        </p>
                        {order.note && (
                          <p className="text-xs italic text-[#736963] mt-0.5">
                            Note: {order.note}
                          </p>
                        )}
                      </div>

                      <div className="text-left md:text-right shrink-0">
                        <p className="text-lg font-bold text-[#1C1C1C] tabular-nums">
                          ৳{order.total.toLocaleString('en-US')}
                        </p>
                        <p className="text-xs text-[#665E5A] tabular-nums">
                          Delivery:{' '}
                          {order.freeDeliveryApplied ? 'Free (৳0)' : `৳${order.deliveryFee}`}
                          {order.onlineDiscount > 0
                            ? ` · 10% Off (-৳${order.onlineDiscount})`
                            : ''}
                        </p>
                      </div>
                    </div>

                    {/* Items & Payment Data */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      <div className="lg:col-span-6 p-3.5 rounded-xl bg-[#FAF7F5] border border-[#E7DFD9] space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#736963]">
                          Items Ordered
                        </p>
                        {order.items.map((item) => (
                          <div
                            key={item.key}
                            className="flex justify-between text-xs text-[#1C1C1C]"
                          >
                            <span>
                              {item.quantity}x {item.name} ({item.size}, {item.color.name})
                            </span>
                            <span className="tabular-nums font-medium">
                              ৳{(item.price * item.quantity).toLocaleString('en-US')}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="lg:col-span-6 p-3.5 rounded-xl bg-[#FAF7F5] border border-[#E7DFD9] space-y-1.5 text-xs">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#736963]">
                          Customer Payment Data
                        </p>
                        <p>
                          Method:{' '}
                          <span className="font-semibold text-[#1C1C1C]">
                            {order.paymentMethodName}
                          </span>{' '}
                          ({order.paymentType === 'online' ? 'Online 10% Off' : 'COD'})
                        </p>
                        {order.senderInfo && (
                          <p>
                            Sender Number / Name:{' '}
                            <span className="font-semibold text-[#1C1C1C]">{order.senderInfo}</span>
                          </p>
                        )}
                        {order.trxId && (
                          <p>
                            TrxID:{' '}
                            <span className="font-mono font-bold text-[#147E93]">
                              {order.trxId}
                            </span>
                          </p>
                        )}
                        {order.paymentAccountInfo && (
                          <p className="text-[11px] text-[#665E5A]">
                            Paid to: {order.paymentAccountInfo}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Admin Controls: Payment Status, Order Status, Courier, Tracking */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#574F4A] mb-1">
                          Payment Status
                        </label>
                        <select
                          value={order.paymentStatus}
                          onChange={(e) =>
                            onUpdateOrder(order.orderNumber, {
                              paymentStatus: e.target.value as OrderPaymentStatus,
                            })
                          }
                          className="w-full h-9 px-2.5 text-xs font-medium bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                        >
                          {PAYMENT_STATUSES.map((ps) => (
                            <option key={ps} value={ps}>
                              {ps}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#574F4A] mb-1">
                          Order Status
                        </label>
                        <select
                          value={order.orderStatus}
                          onChange={(e) =>
                            onUpdateOrder(order.orderNumber, {
                              orderStatus: e.target.value as OrderStatus,
                            })
                          }
                          className="w-full h-9 px-2.5 text-xs font-medium bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                        >
                          {ORDER_STATUSES.map((os) => (
                            <option key={os} value={os}>
                              {os}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#574F4A] mb-1">
                          Courier Service
                        </label>
                        <select
                          value={order.courierService || 'Steadfast'}
                          onChange={(e) =>
                            onUpdateOrder(order.orderNumber, {
                              courierService: e.target.value as CourierService,
                            })
                          }
                          className="w-full h-9 px-2.5 text-xs font-medium bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                        >
                          {COURIER_SERVICES.map((cs) => (
                            <option key={cs} value={cs}>
                              {cs}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-[#574F4A] mb-1">
                          Tracking ID / URL
                        </label>
                        <input
                          type="text"
                          value={order.trackingId || ''}
                          onChange={(e) =>
                            onUpdateOrder(order.orderNumber, { trackingId: e.target.value })
                          }
                          placeholder="e.g. SF-984312 or tracking link"
                          className="w-full h-9 px-2.5 text-xs bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                        />
                      </div>
                    </div>

                    {/* Two One-Click WhatsApp Reminder Buttons */}
                    <div className="pt-2 border-t border-[#EFE8E1] flex flex-wrap items-center gap-2.5">
                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          paymentReminderMsg
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-[#D2998C] bg-[#FAF7F5] text-xs font-semibold text-[#1C1C1C] hover:border-[#189AB4] hover:text-[#147E93] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#189AB4]" />
                        <span>Send Payment Reminder</span>
                      </a>

                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          deliveryUpdateMsg
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] transition-colors"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>Send Order / Delivery Update</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB: PAYMENT SETTINGS */}
      {activeTab === 'payments' && (
        <div className="space-y-5">
          {!showPmForm ? (
            <div className="bg-white rounded-2xl border border-[#E2D9D2] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1C1C1C]">
                    Online Payment Methods (bKash, Rocket, Bank & Custom)
                  </h2>
                  <p className="text-xs text-[#665E5A]">
                    Active methods are displayed to customers during Online Payment checkout.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {pmNotice && (
                    <span className="text-xs font-medium text-[#147E93]">{pmNotice}</span>
                  )}
                  <button
                    type="button"
                    onClick={openCreatePaymentMethod}
                    className="h-10 px-4 inline-flex items-center gap-1.5 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Payment Method</span>
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#EFE8E1]">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-bold text-[#1C1C1C]">{method.name}</span>
                        <span className="text-xs text-[#736963]">
                          · {method.kind === 'bank' ? 'Bank Account' : method.accountType || 'Personal'}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            method.active ? 'text-[#147E93]' : 'text-[#9A2E24]'
                          }`}
                        >
                          · {method.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>

                      {method.kind === 'bank' ? (
                        <p className="text-xs text-[#4F4743] tabular-nums">
                          {method.bankName} · A/C: {method.accountNumber} ({method.accountHolderName}) ·{' '}
                          {method.branchName}
                          {method.routingNumber ? ` · Routing: ${method.routingNumber}` : ''}
                        </p>
                      ) : (
                        <p className="text-xs text-[#4F4743] tabular-nums">
                          Account Number: <span className="font-semibold">{method.accountNumber}</span>
                        </p>
                      )}
                      <p className="text-xs text-[#736963]">{method.instructions}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleTogglePaymentActive(method.id)}
                        className={`h-8 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                          method.active
                            ? 'border-[#189AB4] bg-[#189AB4]/10 text-[#147E93]'
                            : 'border-[#E2D9D2] bg-[#FAF7F5] text-[#574F4A]'
                        }`}
                      >
                        {method.active ? 'Disable' : 'Enable'}
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditPaymentMethod(method)}
                        className="h-8 px-3 inline-flex items-center gap-1 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeletePaymentMethod(method)}
                        className="h-8 px-3 inline-flex items-center gap-1 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#9A2E24] hover:bg-[#FDF2F0] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSavePaymentMethod}
              className="bg-white rounded-2xl border border-[#E2D9D2] p-6 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE8E1]">
                <h2 className="font-display text-lg font-bold text-[#1C1C1C]">
                  {editingPmId ? 'Edit Payment Method' : 'Add Payment Method'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowPmForm(false)}
                  className="h-8 px-3 rounded-lg border border-[#E2D9D2] text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Method Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={pmName}
                    onChange={(e) => setPmName(e.target.value)}
                    placeholder="e.g. bKash, Rocket, Nagad, Bank Account"
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Method Category *
                  </label>
                  <select
                    value={pmKind}
                    onChange={(e) =>
                      setPmKind(e.target.value as 'mobile-banking' | 'bank')
                    }
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  >
                    <option value="mobile-banking">Mobile Banking (bKash / Rocket / Nagad)</option>
                    <option value="bank">Bank Account</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Account Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={pmAccountNumber}
                    onChange={(e) => setPmAccountNumber(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg tabular-nums"
                  />
                </div>

                {pmKind === 'mobile-banking' ? (
                  <div>
                    <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                      Account Type
                    </label>
                    <select
                      value={pmAccountType}
                      onChange={(e) =>
                        setPmAccountType(
                          e.target.value as 'Personal' | 'Merchant' | 'Agent'
                        )
                      }
                      className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                    >
                      <option value="Personal">Personal</option>
                      <option value="Merchant">Merchant</option>
                      <option value="Agent">Agent</option>
                    </select>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={pmBankName}
                        onChange={(e) => setPmBankName(e.target.value)}
                        className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                        Account Holder Name
                      </label>
                      <input
                        type="text"
                        value={pmAccountHolder}
                        onChange={(e) => setPmAccountHolder(e.target.value)}
                        className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                        Branch Name
                      </label>
                      <input
                        type="text"
                        value={pmBranch}
                        onChange={(e) => setPmBranch(e.target.value)}
                        className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                        Routing Number
                      </label>
                      <input
                        type="text"
                        value={pmRouting}
                        onChange={(e) => setPmRouting(e.target.value)}
                        className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg tabular-nums"
                      />
                    </div>
                  </>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                  Custom Payment Instructions
                </label>
                <textarea
                  rows={2}
                  value={pmInstructions}
                  onChange={(e) => setPmInstructions(e.target.value)}
                  className="w-full p-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowPmForm(false)}
                  className="h-10 px-4 rounded-lg border border-[#E2D9D2] text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] cursor-pointer"
                >
                  Save Payment Method
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* TAB: DELIVERY SETTINGS */}
      {activeTab === 'delivery' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Free Delivery Threshold & Add Zone */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-[#E2D9D2] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1C1C1C]">
                    Free Delivery Threshold
                  </h2>
                  <p className="text-xs text-[#665E5A]">
                    Automatically sets Delivery Fee to ৳0 when subtotal qualifies.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onSaveDeliverySettings({
                      ...deliverySettings,
                      freeDeliveryEnabled: !deliverySettings.freeDeliveryEnabled,
                    })
                  }
                  className={`h-8 px-3 rounded-lg border text-xs font-semibold cursor-pointer ${
                    deliverySettings.freeDeliveryEnabled
                      ? 'border-[#189AB4] bg-[#189AB4] text-white'
                      : 'border-[#E2D9D2] bg-[#FAF7F5] text-[#574F4A]'
                  }`}
                >
                  {deliverySettings.freeDeliveryEnabled ? 'Active' : 'Inactive'}
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                  Minimum Order Amount (৳)
                </label>
                <input
                  type="number"
                  min="0"
                  value={deliverySettings.freeDeliveryMinAmount}
                  onChange={(e) =>
                    onSaveDeliverySettings({
                      ...deliverySettings,
                      freeDeliveryMinAmount: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg tabular-nums"
                />
              </div>
            </div>

            <form
              onSubmit={handleAddZone}
              className="bg-white rounded-2xl border border-[#E2D9D2] p-5 space-y-3.5"
            >
              <h2 className="font-display text-lg font-bold text-[#1C1C1C]">
                Add Delivery Zone
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                  Zone Name *
                </label>
                <input
                  type="text"
                  required
                  value={newZoneName}
                  onChange={(e) => setNewZoneName(e.target.value)}
                  placeholder="e.g. Chittagong City Express"
                  className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Charge (৳) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={newZoneCharge}
                    onChange={(e) => setNewZoneCharge(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Estimated Time
                  </label>
                  <input
                    type="text"
                    value={newZoneDays}
                    onChange={(e) => setNewZoneDays(e.target.value)}
                    placeholder="2–3 days"
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full h-10 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Zone</span>
              </button>
            </form>
          </div>

          {/* Right: Existing Delivery Zones */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2D9D2] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#1C1C1C]">
                Configured Delivery Zones ({deliverySettings.zones.length})
              </h2>
              {deliveryNotice && (
                <span className="text-xs font-medium text-[#147E93]">{deliveryNotice}</span>
              )}
            </div>

            <div className="divide-y divide-[#EFE8E1]">
              {deliverySettings.zones.map((zone) => {
                const isEditing = editingZoneId === zone.id;
                return (
                  <div
                    key={zone.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    {isEditing ? (
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={editZoneName}
                          onChange={(e) => setEditZoneName(e.target.value)}
                          className="h-9 px-2.5 text-xs border border-[#189AB4] rounded-lg bg-[#FAF7F5]"
                        />
                        <input
                          type="number"
                          min="0"
                          value={editZoneCharge}
                          onChange={(e) => setEditZoneCharge(e.target.value)}
                          className="h-9 px-2.5 text-xs border border-[#E2D9D2] rounded-lg bg-[#FAF7F5] tabular-nums"
                        />
                        <input
                          type="text"
                          value={editZoneDays}
                          onChange={(e) => setEditZoneDays(e.target.value)}
                          className="h-9 px-2.5 text-xs border border-[#E2D9D2] rounded-lg bg-[#FAF7F5]"
                        />
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm font-semibold text-[#1C1C1C]">{zone.name}</p>
                        <p className="text-xs text-[#736963] tabular-nums">
                          Charge: <span className="font-semibold text-[#147E93]">৳{zone.charge}</span>{' '}
                          · {zone.estimatedDays}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-2 shrink-0">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleSaveEditZone(zone)}
                            className="h-8 px-3 rounded-lg bg-[#189AB4] text-white text-xs font-semibold cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingZoneId(null)}
                            className="h-8 px-3 rounded-lg border border-[#E2D9D2] text-xs font-medium cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleStartEditZone(zone)}
                            className="h-8 px-3 inline-flex items-center gap-1 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteZone(zone)}
                            className="h-8 px-3 inline-flex items-center gap-1 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#9A2E24] hover:bg-[#FDF2F0] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB: CATEGORY MANAGER */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddCategory}
            className="lg:col-span-4 bg-white rounded-2xl border border-[#E2D9D2] p-5 space-y-4"
          >
            <h2 className="font-display text-lg font-bold text-[#1C1C1C]">Add New Category</h2>
            <div>
              <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                Category Name (English) *
              </label>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="e.g. Perfumes & Fragrance"
                className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                Bengali Label (Optional)
              </label>
              <input
                type="text"
                value={newCatNameBn}
                onChange={(e) => setNewCatNameBn(e.target.value)}
                placeholder="e.g. পারফিউম"
                className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
              />
            </div>
            <button
              type="submit"
              className="w-full h-10 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          </form>

          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E2D9D2] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#1C1C1C]">
                Active Storefront Categories
              </h2>
              {catNotice && (
                <span className="text-xs font-medium text-[#147E93]">{catNotice}</span>
              )}
            </div>

            <div className="divide-y divide-[#EFE8E1]">
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat.name).length;
                const isEditing = editingCatId === cat.id;

                return (
                  <div
                    key={cat.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    {isEditing ? (
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={editCatName}
                          onChange={(e) => setEditCatName(e.target.value)}
                          placeholder="Category name"
                          className="h-9 px-3 text-sm border border-[#189AB4] rounded-lg bg-[#FAF7F5]"
                        />
                        <input
                          type="text"
                          value={editCatNameBn}
                          onChange={(e) => setEditCatNameBn(e.target.value)}
                          placeholder="Bengali label"
                          className="h-9 px-3 text-sm border border-[#E2D9D2] rounded-lg bg-[#FAF7F5]"
                        />
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm font-semibold text-[#1C1C1C]">
                          {cat.name}{' '}
                          <span className="font-normal text-[#736963]">({cat.nameBn})</span>
                        </p>
                        <p className="text-xs text-[#736963] tabular-nums">
                          {count} {count === 1 ? 'product' : 'products'} assigned
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-2 shrink-0">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleSaveEditCat(cat)}
                            className="h-8 px-3 rounded-lg bg-[#189AB4] text-white text-xs font-semibold cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingCatId(null)}
                            className="h-8 px-3 rounded-lg border border-[#E2D9D2] text-xs font-medium cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleStartEditCat(cat)}
                            className="h-8 px-3 inline-flex items-center gap-1 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Rename</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCategory(cat)}
                            className="h-8 px-3 inline-flex items-center gap-1 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#9A2E24] hover:bg-[#FDF2F0] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB: PRODUCT MANAGER */}
      {activeTab === 'products' && (
        <div className="space-y-5">
          {!showProductForm ? (
            <div className="bg-white rounded-2xl border border-[#E2D9D2] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <input
                    type="search"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Filter products..."
                    className="h-10 w-64 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
                  />
                  {productNotice && (
                    <span className="text-xs font-medium text-[#147E93]">{productNotice}</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={openCreateProduct}
                  className="h-10 px-4 inline-flex items-center gap-1.5 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              <div className="divide-y divide-[#EFE8E1]">
                {filteredAdminProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#F3EFEA] border border-[#E7DFD9] shrink-0">
                        <ProductVisual
                          type={prod.visualType}
                          colorHex={prod.colors[0]?.hex || '#D8C7B4'}
                          imageUrl={prod.imageUrl}
                          alt={prod.name}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1C1C1C] truncate">{prod.name}</p>
                        <p className="text-xs text-[#736963] tabular-nums">
                          {prod.category} · ৳{prod.price.toLocaleString('en-US')}
                          {prod.compareAtPrice
                            ? ` (Old ৳${prod.compareAtPrice.toLocaleString('en-US')})`
                            : ''}{' '}
                          · {prod.colors.length} colors
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditProduct(prod)}
                        className="h-8 px-3 inline-flex items-center gap-1 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(prod)}
                        className="h-8 px-3 inline-flex items-center gap-1 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#9A2E24] hover:bg-[#FDF2F0] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSaveProduct}
              className="bg-white rounded-2xl border border-[#E2D9D2] p-6 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#EFE8E1]">
                <h2 className="font-display text-xl font-bold text-[#1C1C1C]">
                  {editingProductId ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="h-9 px-3 rounded-lg border border-[#E2D9D2] text-xs font-semibold text-[#1C1C1C] hover:border-[#1C1C1C] cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              {productFormError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#FDF2F0] border border-[#E5B8B0] text-xs font-medium text-[#9A2E24]"
                >
                  {productFormError}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Product Name (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Product Name (Bengali)
                  </label>
                  <input
                    type="text"
                    value={pNameBn}
                    onChange={(e) => setPNameBn(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Category *
                  </label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Tag Label (Optional)
                  </label>
                  <input
                    type="text"
                    value={pTag}
                    onChange={(e) => setPTag(e.target.value)}
                    placeholder="e.g. Bestseller, New Arrival"
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Base New Price (৳) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Base Old Price / Strikethrough (৳)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={pComparePrice}
                    onChange={(e) => setPComparePrice(e.target.value)}
                    placeholder="Optional"
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg tabular-nums"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Available Sizes (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={pSizesText}
                    onChange={(e) => setPSizesText(e.target.value)}
                    placeholder="S, M, L, XL"
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Fallback Studio Graphic
                  </label>
                  <select
                    value={pVisualType}
                    onChange={(e) => setPVisualType(e.target.value as ProductVisualType)}
                    className="w-full h-10 px-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  >
                    {VISUAL_TYPES.map((vt) => (
                      <option key={vt} value={vt}>
                        {vt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF7F5] border border-[#E7DFD9] space-y-3">
                <p className="text-xs font-semibold text-[#1C1C1C]">
                  Product Image (URL or Upload)
                </p>
                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                  <input
                    type="text"
                    value={pImageUrl}
                    onChange={(e) => setPImageUrl(e.target.value)}
                    placeholder="Paste image URL or upload a file..."
                    className="flex-1 h-10 px-3 text-sm bg-white border border-[#E2D9D2] rounded-lg"
                  />
                  <label className="h-10 px-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D2998C] bg-white text-xs font-semibold text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5 text-[#189AB4]" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>
                  {pImageUrl && (
                    <button
                      type="button"
                      onClick={() => setPImageUrl('')}
                      className="h-10 px-3 rounded-lg border border-[#E2D9D2] bg-white text-xs font-medium text-[#9A2E24] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Description (English)
                  </label>
                  <textarea
                    rows={3}
                    value={pDescription}
                    onChange={(e) => setPDescription(e.target.value)}
                    className="w-full p-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                    Description (Bengali)
                  </label>
                  <textarea
                    rows={3}
                    value={pDescriptionBn}
                    onChange={(e) => setPDescriptionBn(e.target.value)}
                    className="w-full p-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1C1C] mb-1">
                  Specifications (One per line)
                </label>
                <textarea
                  rows={3}
                  value={pSpecsText}
                  onChange={(e) => setPSpecsText(e.target.value)}
                  className="w-full p-3 text-sm bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg"
                />
              </div>

              <div className="p-4 rounded-xl bg-[#FAF7F5] border border-[#E7DFD9] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#1C1C1C]">
                      Color Variants & Per-Color Custom Pricing
                    </p>
                    <p className="text-[11px] text-[#665E5A]">
                      Leave custom color prices blank to use the product’s base New/Old price.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddColorRow}
                    className="h-8 px-3 inline-flex items-center gap-1 rounded-lg bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-[#189AB4] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Color</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {pColors.map((color, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-white rounded-lg border border-[#E2D9D2] grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                    >
                      <div className="sm:col-span-1 flex items-center">
                        <input
                          type="color"
                          value={color.hex}
                          onChange={(e) => handleUpdateColorRow(idx, { hex: e.target.value })}
                          aria-label="Color swatch"
                          className="w-9 h-9 rounded border border-[#E2D9D2] cursor-pointer"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <input
                          type="text"
                          value={color.name}
                          onChange={(e) => handleUpdateColorRow(idx, { name: e.target.value })}
                          placeholder="Color Name"
                          className="w-full h-9 px-2.5 text-xs border border-[#E2D9D2] rounded-md"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          value={color.nameBn}
                          onChange={(e) => handleUpdateColorRow(idx, { nameBn: e.target.value })}
                          placeholder="Bengali"
                          className="w-full h-9 px-2.5 text-xs border border-[#E2D9D2] rounded-md"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="number"
                          min="0"
                          value={color.price ?? ''}
                          onChange={(e) =>
                            handleUpdateColorRow(idx, {
                              price: e.target.value ? Number(e.target.value) : undefined,
                            })
                          }
                          placeholder="Custom New ৳"
                          className="w-full h-9 px-2.5 text-xs border border-[#E2D9D2] rounded-md tabular-nums"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <input
                          type="number"
                          min="0"
                          value={color.compareAtPrice ?? ''}
                          onChange={(e) =>
                            handleUpdateColorRow(idx, {
                              compareAtPrice: e.target.value
                                ? Number(e.target.value)
                                : undefined,
                            })
                          }
                          placeholder="Custom Old ৳"
                          className="w-full h-9 px-2.5 text-xs border border-[#E2D9D2] rounded-md tabular-nums"
                        />
                      </div>
                      <div className="sm:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleRemoveColorRow(idx)}
                          disabled={pColors.length <= 1}
                          aria-label="Remove color"
                          className="p-2 text-[#9A2E24] disabled:opacity-30 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="sm:col-span-12 flex flex-wrap items-center gap-2 pt-2 mt-1 border-t border-[#EFE8E1]">
                        <label className="h-8 px-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#E2D9D2] bg-[#FAF7F5] text-[11px] font-semibold text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5 text-[#189AB4]" />
                          <span>Upload Color Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleColorImageUpload(idx, e)}
                            className="hidden"
                          />
                        </label>
                        <input
                          type="text"
                          value={color.imageUrl || ''}
                          onChange={(e) =>
                            handleUpdateColorRow(idx, { imageUrl: e.target.value })
                          }
                          placeholder="Or paste image URL for this color..."
                          className="flex-1 min-w-[180px] h-8 px-2.5 text-xs border border-[#E2D9D2] rounded-md"
                        />
                        {color.imageUrl && (
                          <img
                            src={color.imageUrl}
                            alt={color.name}
                            className="w-8 h-8 rounded object-cover border border-[#E2D9D2] shrink-0"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="h-11 px-5 rounded-lg border border-[#E2D9D2] text-sm font-semibold text-[#1C1C1C] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-lg bg-[#189AB4] text-white text-sm font-semibold hover:bg-[#137E94] cursor-pointer"
                >
                  {editingProductId ? 'Save Product Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* TAB: SINGLE-FOLDER SOURCE CODE VIEWER / EXPORTER */}
      {activeTab === 'source' && (
        <div className="bg-white rounded-2xl border border-[#E2D9D2] overflow-hidden">
          <div className="p-5 border-b border-[#E7DFD9] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#FAF7F5]">
            <div>
              <h2 className="font-display text-lg font-bold text-[#1C1C1C]">
                Single-Folder Flat Source Export ({exportFiles.length} Files)
              </h2>
              <p className="text-xs text-[#665E5A] mt-0.5">
                All files are flat in one root folder, with your latest saved Categories, Products,
                Payment Settings, and Delivery Settings baked into{' '}
                <code className="font-semibold">shopData.ts</code>.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownloadAllZip}
              className="h-10 px-4 inline-flex items-center gap-2 rounded-lg bg-[#189AB4] text-white text-xs font-semibold hover:bg-[#137E94] transition-colors cursor-pointer shrink-0"
            >
              <FolderArchive className="w-4 h-4" />
              <span>Download All Flat Files (.zip)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E7DFD9] p-3 space-y-1 max-h-[540px] overflow-y-auto bg-[#FAF7F5]/60">
              {exportFiles.map((file) => {
                const active = file.filename === selectedExportFile.filename;
                return (
                  <button
                    key={file.filename}
                    type="button"
                    onClick={() => setSelectedFilename(file.filename)}
                    className={`w-full px-3 py-2 rounded-lg text-left flex items-center justify-between gap-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1C1C] text-white'
                        : 'text-[#1C1C1C] hover:bg-[#EFE8E1]'
                    }`}
                  >
                    <span className="truncate font-mono">{file.filename}</span>
                    {file.filename === 'shopData.ts' && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded ${
                          active ? 'bg-[#189AB4] text-white' : 'bg-[#189AB4]/15 text-[#147E93]'
                        }`}
                      >
                        Live
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 flex flex-col">
              <div className="px-4 py-3 border-b border-[#E7DFD9] flex flex-wrap items-center justify-between gap-2 bg-white">
                <div>
                  <p className="text-xs font-mono font-semibold text-[#1C1C1C]">
                    {selectedExportFile.filename}
                  </p>
                  {selectedExportFile.note && (
                    <p className="text-[11px] text-[#147E93]">{selectedExportFile.note}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopySource}
                    className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg border border-[#E2D9D2] text-xs font-medium text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                  >
                    {copiedFile ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#189AB4]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadSingleFile(
                        selectedExportFile.filename,
                        selectedExportFile.content
                      )
                    }
                    className="h-8 px-3 inline-flex items-center gap-1.5 rounded-lg bg-[#1C1C1C] text-white text-xs font-medium hover:bg-[#189AB4] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download File</span>
                  </button>
                </div>
              </div>

              <pre className="flex-1 p-4 text-xs font-mono leading-relaxed text-[#2D2A28] bg-[#FAF7F5] overflow-auto max-h-[480px]">
                <code>{selectedExportFile.content}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

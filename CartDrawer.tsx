import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Printer,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
  Wallet,
  X,
} from 'lucide-react';
import {
  CartItem,
  DeliverySettings,
  LanguageMode,
  OrderRecord,
  PaymentMethod,
  PaymentMethodConfig,
} from './shopTypes';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  initialStep?: 'cart' | 'checkout';
  onClose: () => void;
  items: CartItem[];
  deliverySettings: DeliverySettings;
  selectedZoneId: string;
  onChangeZoneId: (zoneId: string) => void;
  paymentMethods: PaymentMethodConfig[];
  paymentMethod: PaymentMethod;
  onChangePaymentMethod: (method: PaymentMethod) => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
  lang: LanguageMode;
}

function formatPaymentDetailsLine(method: PaymentMethodConfig): string {
  if (method.kind === 'bank') {
    return `${method.bankName || 'Bank'} · A/C: ${method.accountNumber} (${method.accountHolderName || 'KHUSBOO ONLINE SHOP'})`;
  }
  return `${method.name} (${method.accountType || 'Personal'}): ${method.accountNumber}`;
}

function formatReceiptText(receipt: OrderRecord): string {
  const itemLines = receipt.items
    .map(
      (i) =>
        `• ${i.quantity}x ${i.name} (${i.size}, ${i.color.name}) — ৳${(
          i.price * i.quantity
        ).toLocaleString('en-US')}`
    )
    .join('\n');

  const lines = [
    `KHUSBOO ONLINE SHOP — Order Receipt`,
    `Order ID: #${receipt.orderNumber}`,
    `Date: ${receipt.placedAt}`,
    ``,
    `Customer: ${receipt.customerName}`,
    `Phone: ${receipt.phone}`,
    `Delivery Zone: ${receipt.deliveryZoneName}`,
    `District/Thana: ${receipt.districtThana}`,
    `Address: ${receipt.address}`,
    receipt.note ? `Note: ${receipt.note}` : '',
    ``,
    `Items:`,
    itemLines,
    ``,
    `Subtotal: ৳${receipt.subtotal.toLocaleString('en-US')}`,
    receipt.onlineDiscount > 0
      ? `Online Payment Discount (10%): -৳${receipt.onlineDiscount.toLocaleString('en-US')}`
      : '',
    `Delivery Fee: ${
      receipt.freeDeliveryApplied
        ? '৳0 (Free Delivery Applied!)'
        : `৳${receipt.deliveryFee.toLocaleString('en-US')}`
    }`,
    `Total Payable: ৳${receipt.total.toLocaleString('en-US')}`,
    ``,
    `Payment Method: ${receipt.paymentMethodName}`,
    `Payment Status: ${receipt.paymentStatus}`,
    receipt.senderInfo ? `Sender Info: ${receipt.senderInfo}` : '',
    receipt.trxId ? `TrxID: ${receipt.trxId}` : '',
  ];

  return lines.filter((line) => line !== '').join('\n');
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  initialStep = 'cart',
  onClose,
  items,
  deliverySettings,
  selectedZoneId,
  onChangeZoneId,
  paymentMethods,
  paymentMethod,
  onChangePaymentMethod,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  lang,
}) => {
  const activeOnlineMethods = paymentMethods.filter((m) => m.active);
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [selectedOnlineMethodId, setSelectedOnlineMethodId] = useState<string>(
    activeOnlineMethods[0]?.id || ''
  );

  // Customer Checkout Inputs
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [districtThana, setDistrictThana] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [senderInfo, setSenderInfo] = useState('');
  const [trxId, setTrxId] = useState('');
  const [formError, setFormError] = useState('');

  // Receipt & Copy Feedback
  const [receipt, setReceipt] = useState<OrderRecord | null>(null);
  const [copiedAccountKey, setCopiedAccountKey] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (items.length > 0) {
      setStep(initialStep);
    } else if (step !== 'confirmed') {
      setStep('cart');
    }
  }, [isOpen, initialStep, items.length]);

  useEffect(() => {
    if (
      activeOnlineMethods.length > 0 &&
      !activeOnlineMethods.some((m) => m.id === selectedOnlineMethodId)
    ) {
      setSelectedOnlineMethodId(activeOnlineMethods[0].id);
    }
  }, [activeOnlineMethods, selectedOnlineMethodId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedZone =
    deliverySettings.zones.find((z) => z.id === selectedZoneId) ||
    deliverySettings.zones[0];

  const selectedOnlineMethod =
    activeOnlineMethods.find((m) => m.id === selectedOnlineMethodId) ||
    activeOnlineMethods[0];

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const onlineDiscount = paymentMethod === 'online' ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = Math.max(0, subtotal - onlineDiscount);

  const freeDeliveryApplied =
    items.length > 0 &&
    deliverySettings.freeDeliveryEnabled &&
    subtotal >= deliverySettings.freeDeliveryMinAmount;

  const deliveryFee =
    items.length === 0 ? 0 : freeDeliveryApplied ? 0 : selectedZone?.charge ?? 70;
  const total = discountedSubtotal + deliveryFee;
  const remainingForFree = deliverySettings.freeDeliveryEnabled
    ? Math.max(0, deliverySettings.freeDeliveryMinAmount - subtotal)
    : 0;

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      if (key === 'summary') {
        setCopiedSummary(true);
        window.setTimeout(() => setCopiedSummary(false), 1600);
      } else {
        setCopiedAccountKey(key);
        window.setTimeout(() => setCopiedAccountKey(null), 1600);
      }
    } catch {
      // Clipboard blocked fallback
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim().replace(/\s+/g, '');
    const trimmedDistrict = districtThana.trim();
    const trimmedAddress = address.trim();
    const trimmedSender = senderInfo.trim();
    const trimmedTrx = trxId.trim();

    if (trimmedName.length < 2) {
      setFormError(
        lang === 'bn' ? 'অনুগ্রহ করে আপনার পুরো নাম লিখুন।' : 'Please enter your full name.'
      );
      return;
    }
    if (!/^01[3-9]\d{8}$/.test(trimmedPhone) && trimmedPhone.length < 10) {
      setFormError(
        lang === 'bn'
          ? 'অনুগ্রহ করে একটি সঠিক মোবাইল নম্বর দিন (যেমন: 01997657373)।'
          : 'Please enter a valid mobile number (e.g. 01997657373).'
      );
      return;
    }
    if (!selectedZone) {
      setFormError('Please select a Delivery Zone.');
      return;
    }
    if (trimmedDistrict.length < 2) {
      setFormError(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার জেলা / থানার নাম লিখুন।'
          : 'Please enter your District / Thana.'
      );
      return;
    }
    if (trimmedAddress.length < 6) {
      setFormError(
        lang === 'bn'
          ? 'অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।'
          : 'Please enter your complete delivery address.'
      );
      return;
    }

    if (paymentMethod === 'online') {
      if (!selectedOnlineMethod) {
        setFormError('No active online payment method is currently available.');
        return;
      }
      if (trimmedSender.length < 3) {
        setFormError(
          lang === 'bn'
            ? 'অনুগ্রহ করে প্রেরকের মোবাইল নম্বর বা অ্যাকাউন্টের নাম লিখুন।'
            : 'Please enter your Sender Phone Number or Account Name.'
        );
        return;
      }
      if (trimmedTrx.length < 4) {
        setFormError(
          lang === 'bn'
            ? 'অনুগ্রহ করে সঠিক Transaction ID (TrxID) লিখুন।'
            : 'Please enter a valid Transaction ID (TrxID).'
        );
        return;
      }
    }

    const orderNum = `KHS-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      orderNumber: orderNum,
      customerName: trimmedName,
      phone: trimmedPhone,
      districtThana: trimmedDistrict,
      address: trimmedAddress,
      note: note.trim() || undefined,
      deliveryZoneId: selectedZone.id,
      deliveryZoneName: selectedZone.name,
      paymentType: paymentMethod,
      paymentMethodName:
        paymentMethod === 'online' && selectedOnlineMethod
          ? selectedOnlineMethod.name
          : 'Cash on Delivery',
      paymentAccountInfo:
        paymentMethod === 'online' && selectedOnlineMethod
          ? formatPaymentDetailsLine(selectedOnlineMethod)
          : undefined,
      senderInfo: paymentMethod === 'online' ? trimmedSender : undefined,
      trxId: paymentMethod === 'online' ? trimmedTrx : undefined,
      paymentStatus: paymentMethod === 'online' ? 'Pending Verification' : 'Unpaid',
      orderStatus: paymentMethod === 'online' ? 'Pending Verification' : 'Processing',
      items: [...items],
      subtotal,
      onlineDiscount,
      deliveryFee,
      freeDeliveryApplied,
      total,
      placedAt: new Date().toLocaleString('en-BD', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    setFormError('');
    setReceipt(newOrder);
    setStep('confirmed');
    onPlaceOrder(newOrder);
  };

  const handleResetAndClose = () => {
    setStep('cart');
    setReceipt(null);
    setCustomerName('');
    setPhone('');
    setDistrictThana('');
    setAddress('');
    setNote('');
    setSenderInfo('');
    setTrxId('');
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1C1C]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-[#FAF7F5] border-l border-[#E2D9D2] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-white border-b border-[#E7DFD9] flex items-center justify-between no-print">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  setFormError('');
                }}
                aria-label="Back to cart"
                className="p-1.5 -ml-1.5 rounded-lg text-[#1C1C1C] hover:bg-[#FAF7F5] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#1C1C1C]">
              {step === 'cart' && (lang === 'bn' ? 'শপিং ব্যাগ' : 'Shopping Bag')}
              {step === 'checkout' && (lang === 'bn' ? 'চেকআউট ও পেমেন্ট' : 'Checkout & Payment')}
              {step === 'confirmed' &&
                (lang === 'bn' ? 'অর্ডার রসিদ ও রিমাইন্ডার' : 'Order Receipt & Reminder')}
            </h2>
            {step === 'cart' && items.length > 0 && (
              <span className="text-xs font-medium text-[#736963] tabular-nums">
                ({items.reduce((acc, i) => acc + i.quantity, 0)})
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={step === 'confirmed' ? handleResetAndClose : onClose}
            aria-label="Close drawer"
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#E2D9D2] text-[#1C1C1C] hover:border-[#1C1C1C] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STEP 1: CART ITEMS */}
        {step === 'cart' && (
          <>
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#E7DFD9] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-[#D2998C]" />
                </div>
                <p className="font-display text-xl font-semibold text-[#1C1C1C]">
                  {lang === 'bn' ? 'আপনার ব্যাগ খালি' : 'Your bag is empty'}
                </p>
                <p className="mt-1.5 text-sm text-[#665E5A] max-w-xs">
                  {lang === 'bn'
                    ? 'পোশাক, শীতের কালেকশন, স্কিন কেয়ার বা স্মার্ট গ্যাজেট যোগ করুন।'
                    : 'Explore our curated clothing, winter wear, skincare, and useful gadgets.'}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 h-10 px-5 rounded-lg bg-[#189AB4] text-white text-sm font-semibold hover:bg-[#137E94] transition-colors cursor-pointer"
                >
                  {lang === 'bn' ? 'শপিং শুরু করুন' : 'Start Shopping'}
                </button>
              </div>
            ) : (
              <>
                {deliverySettings.freeDeliveryEnabled && (
                  <div className="px-5 py-3 bg-[#F3EFEA] border-b border-[#E7DFD9]">
                    <div className="flex items-center justify-between text-xs font-medium text-[#4F4743]">
                      <span className="flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5 text-[#189AB4]" aria-hidden="true" />
                        {freeDeliveryApplied
                          ? '🎉 Free Delivery Applied!'
                          : lang === 'bn'
                            ? `ফ্রি ডেলিভারির জন্য আরও ৳${remainingForFree.toLocaleString('en-US')} যোগ করুন`
                            : `Add ৳${remainingForFree.toLocaleString('en-US')} more for free delivery`}
                      </span>
                      <span className="tabular-nums text-[#736963]">
                        {Math.min(
                          100,
                          Math.round((subtotal / deliverySettings.freeDeliveryMinAmount) * 100)
                        )}
                        %
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-[#E2D9D2] overflow-hidden">
                      <div
                        className="h-full bg-[#189AB4] rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min(
                            100,
                            (subtotal / deliverySettings.freeDeliveryMinAmount) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="p-3 bg-white rounded-xl border border-[#E7DFD9] flex gap-3.5"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F3EFEA] shrink-0 border border-[#EDE6DF]">
                        <ProductVisual
                          type={item.visualType}
                          colorHex={item.color.hex}
                          imageUrl={item.imageUrl}
                          alt={item.name}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[#1C1C1C] truncate">
                              {lang === 'bn' ? item.nameBn || item.name : item.name}
                            </h3>
                            <p className="text-xs text-[#736963] mt-0.5">
                              {item.size} ·{' '}
                              {lang === 'bn'
                                ? item.color.nameBn || item.color.name
                                : item.color.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#8A807A] hover:text-[#B9382C] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E2D9D2] rounded-md bg-[#FAF7F5] h-7">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-full flex items-center justify-center text-[#1C1C1C] hover:text-[#189AB4] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-full flex items-center justify-center text-[#1C1C1C] hover:text-[#189AB4] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#1C1C1C] tabular-nums">
                            ৳{(item.price * item.quantity).toLocaleString('en-US')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Delivery Zone, Payment Toggle & Totals */}
                <div className="p-5 bg-white border-t border-[#E7DFD9] space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#1C1C1C] mb-2">
                      {lang === 'bn' ? 'পেমেন্ট পদ্ধতি' : 'Payment Option'}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onChangePaymentMethod('cod')}
                        className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          paymentMethod === 'cod'
                            ? 'border-[#189AB4] bg-[#189AB4]/8'
                            : 'border-[#E2D9D2] bg-[#FAF7F5] hover:border-[#D2998C]'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#1C1C1C] flex items-center gap-1.5">
                          <Wallet className="w-3.5 h-3.5 text-[#189AB4]" />
                          <span>{lang === 'bn' ? 'ক্যাশ অন ডেলিভারি' : 'Cash on Delivery'}</span>
                        </p>
                        <p className="text-[11px] text-[#665E5A] mt-0.5">Pay at doorstep</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onChangePaymentMethod('online')}
                        className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          paymentMethod === 'online'
                            ? 'border-[#189AB4] bg-[#189AB4]/10'
                            : 'border-[#E2D9D2] bg-[#FAF7F5] hover:border-[#D2998C]'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#1C1C1C] flex items-center gap-1.5">
                          <CreditCard className="w-3.5 h-3.5 text-[#189AB4]" />
                          <span>{lang === 'bn' ? 'অনলাইন পেমেন্ট' : 'Online Payment'}</span>
                        </p>
                        <p className="text-[11px] font-semibold text-[#147E93] mt-0.5">
                          Auto 10% Discount
                        </p>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cart-zone-select"
                      className="block text-xs font-semibold text-[#1C1C1C] mb-1.5"
                    >
                      {lang === 'bn' ? 'ডেলিভারি এলাকা' : 'Delivery Zone / Area'}
                    </label>
                    <select
                      id="cart-zone-select"
                      value={selectedZone?.id || ''}
                      onChange={(e) => onChangeZoneId(e.target.value)}
                      className="w-full h-10 px-3 text-xs font-medium bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg text-[#1C1C1C] focus:outline-none focus:border-[#189AB4]"
                    >
                      {deliverySettings.zones.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.name} —{' '}
                          {freeDeliveryApplied ? '৳0 (Free Delivery)' : `৳${zone.charge}`} (
                          {zone.estimatedDays})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#574F4A]">
                      <span>{lang === 'bn' ? 'সাবটোটাল' : 'Subtotal'}</span>
                      <span className="tabular-nums font-medium">
                        ৳{subtotal.toLocaleString('en-US')}
                      </span>
                    </div>
                    {onlineDiscount > 0 && (
                      <div className="flex justify-between text-[#147E93] font-medium">
                        <span>
                          {lang === 'bn'
                            ? 'অনলাইন পেমেন্ট ছাড় (১০%)'
                            : 'Online Payment Discount (10%)'}
                        </span>
                        <span className="tabular-nums">
                          -৳{onlineDiscount.toLocaleString('en-US')}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-[#574F4A]">
                      <span>{lang === 'bn' ? 'ডেলিভারি চার্জ' : 'Delivery Fee'}</span>
                      <div className="flex items-center gap-2">
                        {freeDeliveryApplied && (
                          <span className="text-[11px] font-semibold text-[#147E93]">
                            🎉 Free Delivery Applied!
                          </span>
                        )}
                        <span className="tabular-nums font-medium">
                          {deliveryFee === 0 ? '৳0' : `৳${deliveryFee.toLocaleString('en-US')}`}
                        </span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#E7DFD9] flex justify-between text-base font-bold text-[#1C1C1C]">
                      <span>{lang === 'bn' ? 'সর্বমোট' : 'Grand Total'}</span>
                      <span className="tabular-nums">৳{total.toLocaleString('en-US')}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full h-11 rounded-lg bg-[#189AB4] text-white text-sm font-semibold hover:bg-[#137E94] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    {lang === 'bn' ? 'চেকআউট করুন' : 'Proceed to Checkout'}
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT FORM WITH CUSTOMER PAYMENT & DELIVERY ZONE CAPTURE */}
        {step === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-y-auto">
            <div className="p-5 space-y-4 flex-1">
              {/* Payment Option Selection */}
              <div>
                <p className="text-xs font-semibold text-[#1C1C1C] mb-2">
                  {lang === 'bn' ? 'পেমেন্ট পদ্ধতি নির্বাচন করুন *' : 'Payment Method *'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onChangePaymentMethod('cod')}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#189AB4] bg-[#189AB4]/10'
                        : 'border-[#E2D9D2] bg-white hover:border-[#D2998C]'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#1C1C1C] flex items-center gap-1.5">
                      <Wallet className="w-3.5 h-3.5 text-[#189AB4]" />
                      <span>Cash on Delivery (COD)</span>
                    </p>
                    <p className="text-[11px] text-[#665E5A] mt-0.5">Standard pricing</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onChangePaymentMethod('online')}
                    disabled={activeOnlineMethods.length === 0}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer disabled:opacity-50 ${
                      paymentMethod === 'online'
                        ? 'border-[#189AB4] bg-[#189AB4]/10'
                        : 'border-[#E2D9D2] bg-white hover:border-[#D2998C]'
                    }`}
                  >
                    <p className="text-xs font-semibold text-[#1C1C1C] flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-[#189AB4]" />
                      <span>Online Payment</span>
                    </p>
                    <p className="text-[11px] font-semibold text-[#147E93] mt-0.5 tabular-nums">
                      Auto 10% Off (-৳{Math.round(subtotal * 0.1).toLocaleString('en-US')})
                    </p>
                  </button>
                </div>
              </div>

              {/* Online Payment Method Cards & TrxID Capture */}
              {paymentMethod === 'online' && activeOnlineMethods.length > 0 && (
                <div className="p-4 rounded-xl bg-white border border-[#189AB4]/40 space-y-3.5">
                  <p className="text-xs font-semibold text-[#1C1C1C]">
                    Select Active Payment Channel *
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {activeOnlineMethods.map((method) => {
                      const active = method.id === selectedOnlineMethod?.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedOnlineMethodId(method.id)}
                          className={`p-2.5 rounded-lg border text-center text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#189AB4] bg-[#189AB4] text-white'
                              : 'border-[#E2D9D2] bg-[#FAF7F5] text-[#1C1C1C] hover:border-[#D2998C]'
                          }`}
                        >
                          <span className="flex items-center justify-center gap-1">
                            {method.kind === 'bank' ? (
                              <Building2 className="w-3.5 h-3.5" />
                            ) : (
                              <Smartphone className="w-3.5 h-3.5" />
                            )}
                            <span className="truncate">{method.name}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedOnlineMethod && (
                    <div className="p-3 rounded-lg bg-[#FAF7F5] border border-[#E7DFD9] space-y-2 text-xs">
                      {selectedOnlineMethod.kind === 'mobile-banking' ? (
                        <>
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="text-[#736963]">
                                {selectedOnlineMethod.name} ({selectedOnlineMethod.accountType || 'Personal'})
                              </span>
                              <p className="text-sm font-bold text-[#1C1C1C] tabular-nums">
                                {selectedOnlineMethod.accountNumber}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyText(
                                  selectedOnlineMethod.accountNumber,
                                  selectedOnlineMethod.id
                                )
                              }
                              className="h-8 px-2.5 inline-flex items-center gap-1 rounded-md border border-[#E2D9D2] bg-white text-xs font-semibold text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                            >
                              {copiedAccountKey === selectedOnlineMethod.id ? (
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
                          </div>
                        </>
                      ) : (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-bold text-[#1C1C1C]">
                              {selectedOnlineMethod.bankName}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyText(
                                  selectedOnlineMethod.accountNumber,
                                  selectedOnlineMethod.id
                                )
                              }
                              className="h-7 px-2 inline-flex items-center gap-1 rounded-md border border-[#E2D9D2] bg-white text-[11px] font-semibold text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                            >
                              {copiedAccountKey === selectedOnlineMethod.id ? (
                                <>
                                  <Check className="w-3 h-3 text-[#189AB4]" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy A/C</span>
                                </>
                              )}
                            </button>
                          </div>
                          <p className="text-[#4F4743]">
                            A/C Name:{' '}
                            <span className="font-semibold text-[#1C1C1C]">
                              {selectedOnlineMethod.accountHolderName}
                            </span>
                          </p>
                          <p className="text-[#4F4743] tabular-nums">
                            A/C No:{' '}
                            <span className="font-semibold text-[#1C1C1C]">
                              {selectedOnlineMethod.accountNumber}
                            </span>
                          </p>
                          {selectedOnlineMethod.branchName && (
                            <p className="text-[#4F4743]">
                              Branch: {selectedOnlineMethod.branchName}
                              {selectedOnlineMethod.routingNumber
                                ? ` · Routing: ${selectedOnlineMethod.routingNumber}`
                                : ''}
                            </p>
                          )}
                        </div>
                      )}

                      <p className="text-[11px] text-[#574F4A] leading-relaxed pt-1 border-t border-[#E7DFD9]">
                        {selectedOnlineMethod.instructions}
                      </p>
                      <p className="text-xs font-bold text-[#147E93] tabular-nums">
                        Amount to Pay Now: ৳{total.toLocaleString('en-US')}
                      </p>
                    </div>
                  )}

                  {/* Required Sender & TrxID Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="checkout-sender"
                        className="block text-[11px] font-semibold text-[#1C1C1C] mb-1"
                      >
                        Sender Phone / Account Name *
                      </label>
                      <input
                        id="checkout-sender"
                        type="text"
                        required={paymentMethod === 'online'}
                        value={senderInfo}
                        onChange={(e) => setSenderInfo(e.target.value)}
                        placeholder="01XXXXXXXXX or Name"
                        className="w-full h-9 px-2.5 text-xs bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-trxid"
                        className="block text-[11px] font-semibold text-[#1C1C1C] mb-1"
                      >
                        Transaction ID (TrxID) *
                      </label>
                      <input
                        id="checkout-trxid"
                        type="text"
                        required={paymentMethod === 'online'}
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        placeholder="e.g. BGD7K92M10"
                        className="w-full h-9 px-2.5 text-xs bg-[#FAF7F5] border border-[#E2D9D2] rounded-lg uppercase focus:outline-none focus:border-[#189AB4]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Delivery Zone Selector */}
              <div>
                <label
                  htmlFor="checkout-zone"
                  className="block text-xs font-semibold text-[#1C1C1C] mb-1.5"
                >
                  Delivery Zone / Area *
                </label>
                <select
                  id="checkout-zone"
                  required
                  value={selectedZone?.id || ''}
                  onChange={(e) => onChangeZoneId(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-white border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
                >
                  {deliverySettings.zones.map((zone) => (
                    <option key={zone.id} value={zone.id}>
                      {zone.name} — {freeDeliveryApplied ? 'Free (৳0)' : `৳${zone.charge}`} (
                      {zone.estimatedDays})
                    </option>
                  ))}
                </select>
              </div>

              {/* Live Order Totals Box */}
              <div className="p-3.5 rounded-xl bg-white border border-[#E7DFD9] space-y-1 text-xs">
                <div className="flex justify-between text-[#574F4A]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">৳{subtotal.toLocaleString('en-US')}</span>
                </div>
                {onlineDiscount > 0 && (
                  <div className="flex justify-between text-[#147E93] font-semibold">
                    <span>10% Online Payment Discount</span>
                    <span className="tabular-nums">-৳{onlineDiscount.toLocaleString('en-US')}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#574F4A]">
                  <span>Delivery ({selectedZone?.name})</span>
                  <span className="tabular-nums font-medium">
                    {freeDeliveryApplied ? '🎉 Free Delivery Applied! (৳0)' : `৳${deliveryFee}`}
                  </span>
                </div>
                <div className="pt-1.5 border-t border-[#F1EAE4] flex justify-between text-sm font-bold text-[#1C1C1C]">
                  <span>Grand Total</span>
                  <span className="tabular-nums text-[#147E93]">
                    ৳{total.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#FDF2F0] border border-[#E5B8B0] text-xs font-medium text-[#9A2E24]"
                >
                  {formError}
                </div>
              )}

              {/* Customer Address Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="cod-name"
                    className="block text-xs font-semibold text-[#1C1C1C] mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cod-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Nafisa Rahman"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cod-phone"
                    className="block text-xs font-semibold text-[#1C1C1C] mb-1"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="cod-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#E2D9D2] rounded-lg tabular-nums focus:outline-none focus:border-[#189AB4]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cod-district"
                  className="block text-xs font-semibold text-[#1C1C1C] mb-1"
                >
                  District / Thana *
                </label>
                <input
                  id="cod-district"
                  type="text"
                  required
                  value={districtThana}
                  onChange={(e) => setDistrictThana(e.target.value)}
                  placeholder="e.g. Mirpur-10, Dhaka"
                  className="w-full h-10 px-3 text-sm bg-white border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
                />
              </div>

              <div>
                <label
                  htmlFor="cod-address"
                  className="block text-xs font-semibold text-[#1C1C1C] mb-1"
                >
                  Full Delivery Address *
                </label>
                <textarea
                  id="cod-address"
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, road, apartment, landmark..."
                  className="w-full p-3 text-sm bg-white border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4] resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="cod-note"
                  className="block text-xs font-semibold text-[#1C1C1C] mb-1"
                >
                  Delivery Note (Optional)
                </label>
                <input
                  id="cod-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Call before delivery"
                  className="w-full h-10 px-3 text-sm bg-white border border-[#E2D9D2] rounded-lg focus:outline-none focus:border-[#189AB4]"
                />
              </div>
            </div>

            <div className="p-5 bg-white border-t border-[#E7DFD9]">
              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#189AB4] text-white text-sm font-semibold hover:bg-[#137E94] transition-colors cursor-pointer"
              >
                Confirm Order · ৳{total.toLocaleString('en-US')}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: POST-ORDER RECEIPT & PAYMENT REMINDER CARD */}
        {step === 'confirmed' && receipt && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
            <div
              id="printable-receipt"
              className="p-5 rounded-2xl bg-white border border-[#E2D9D2] space-y-4 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#EFE8E1]">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-[#189AB4] shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#147E93] tabular-nums">
                      Order #{receipt.orderNumber} Confirmed
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#1C1C1C]">
                      KHUSBOO ONLINE SHOP
                    </h3>
                  </div>
                </div>
                <span className="text-[11px] text-[#736963] text-right">{receipt.placedAt}</span>
              </div>

              {/* Customer Info */}
              <div className="flex items-start gap-2.5 text-xs text-[#4F4743]">
                <MapPin className="w-4 h-4 text-[#D2998C] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-semibold text-sm text-[#1C1C1C]">{receipt.customerName}</p>
                  <p className="tabular-nums">Phone: {receipt.phone}</p>
                  <p>
                    {receipt.districtThana} · {receipt.deliveryZoneName}
                  </p>
                  <p>{receipt.address}</p>
                </div>
              </div>

              {/* Ordered Items */}
              <div className="pt-3 border-t border-[#EFE8E1] space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#736963]">
                  Ordered Items
                </p>
                {receipt.items.map((item) => (
                  <div key={item.key} className="flex justify-between text-xs text-[#1C1C1C]">
                    <span className="pr-2">
                      {item.quantity}x {item.name} ({item.size}, {item.color.name})
                    </span>
                    <span className="tabular-nums font-medium shrink-0">
                      ৳{(item.price * item.quantity).toLocaleString('en-US')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="pt-3 border-t border-[#EFE8E1] space-y-1.5 text-xs">
                <div className="flex justify-between text-[#574F4A]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">৳{receipt.subtotal.toLocaleString('en-US')}</span>
                </div>
                {receipt.onlineDiscount > 0 && (
                  <div className="flex justify-between text-[#147E93] font-semibold">
                    <span>Online Payment Discount (10%)</span>
                    <span className="tabular-nums">
                      -৳{receipt.onlineDiscount.toLocaleString('en-US')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#574F4A]">
                  <span>Delivery ({receipt.deliveryZoneName})</span>
                  <span className="tabular-nums">
                    {receipt.freeDeliveryApplied
                      ? '🎉 Free Delivery Applied! (৳0)'
                      : `৳${receipt.deliveryFee.toLocaleString('en-US')}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#EFE8E1] flex justify-between text-sm font-bold text-[#1C1C1C]">
                  <span>Final Payable Amount</span>
                  <span className="tabular-nums text-[#147E93]">
                    ৳{receipt.total.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              {/* Payment & Reminder Note */}
              <div className="p-3.5 rounded-xl bg-[#FAF7F5] border border-[#E7DFD9] space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#736963]">Payment Method</span>
                  <span className="font-semibold text-[#1C1C1C]">{receipt.paymentMethodName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#736963]">Payment Status</span>
                  <span className="font-semibold text-[#9B5548]">{receipt.paymentStatus}</span>
                </div>
                {receipt.senderInfo && (
                  <div className="flex justify-between">
                    <span className="text-[#736963]">Sender Info</span>
                    <span className="font-medium text-[#1C1C1C]">{receipt.senderInfo}</span>
                  </div>
                )}
                {receipt.trxId && (
                  <div className="flex justify-between">
                    <span className="text-[#736963]">Transaction ID (TrxID)</span>
                    <span className="font-mono font-semibold text-[#1C1C1C]">{receipt.trxId}</span>
                  </div>
                )}

                <p className="pt-2 mt-1 border-t border-[#E7DFD9] text-[11px] leading-relaxed text-[#4F4743]">
                  {receipt.paymentType === 'online'
                    ? `Payment Reminder: Your ${receipt.paymentMethodName} payment (${receipt.paymentAccountInfo || ''}, TrxID: ${receipt.trxId}) is queued for verification. Save or send this receipt on WhatsApp for faster confirmation.`
                    : `Payment Reminder: Please keep ৳${receipt.total.toLocaleString('en-US')} ready for Cash on Delivery—or send payment anytime via bKash/Rocket (01997657373) before dispatch to unlock 10% off.`}
                </p>
              </div>
            </div>

            {/* 3 Receipt Action Buttons */}
            <div className="space-y-2.5 no-print">
              <a
                href={`https://wa.me/8801997657373?text=${encodeURIComponent(
                  formatReceiptText(receipt)
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#189AB4] text-white text-xs sm:text-sm font-semibold hover:bg-[#137E94] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Order & Receipt on WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="h-10 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2D9D2] bg-white text-xs font-semibold text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#189AB4]" />
                  <span>Print / Save Receipt</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyText(formatReceiptText(receipt), 'summary')}
                  className="h-10 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2D9D2] bg-white text-xs font-semibold text-[#1C1C1C] hover:border-[#189AB4] cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#189AB4]" />
                      <span>Copied Summary!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#189AB4]" />
                      <span>Copy Order Summary</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E7DFD9] flex items-center gap-2 text-xs text-[#4F4743]">
                <Phone className="w-4 h-4 text-[#189AB4] shrink-0" />
                <span>
                  Order Hotline:{' '}
                  <a href="tel:01997657373" className="font-semibold text-[#1C1C1C] underline">
                    01997657373
                  </a>
                </span>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full h-11 rounded-lg bg-[#1C1C1C] text-[#FAF7F5] text-sm font-semibold hover:bg-[#32302F] transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

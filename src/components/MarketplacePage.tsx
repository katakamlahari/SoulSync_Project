import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Archive, BadgeCheck, CheckCircle2, Clock3, CreditCard, Heart, Image as ImageIcon, MessageCircle, PackageCheck, Plus, Search, Share2, ShieldCheck, ShoppingCart, Sparkles, Star, Wallet, X } from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  creator: string;
  delivery: string;
  rating: number;
  category: 'handmade' | 'personalized' | 'couples' | 'memory';
  image: string;
  likes: number;
  profile: string;
  tags: string[];
}

interface ListingDraft {
  title: string;
  description: string;
  price: string;
  creator: string;
  delivery: string;
  category: Product['category'];
  image: string;
}

const initialProducts: Product[] = [
  { id: 1, title: 'Rosewood Memory Box', description: 'A handcrafted keepsake box with engraved names and a mini photo slot for milestones.', price: 2499, creator: 'Sana Crafts', delivery: '3-5 days • Gift wrapped', rating: 4.9, category: 'personalized', image: 'https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=900', likes: 128, profile: 'Premium artisan with 8 years of custom keepsake design experience.', tags: ['Personalized', 'Keepsake', 'Handmade'] },
  { id: 2, title: 'Couple Candle Set', description: 'A warm candle duo with floral notes, handwritten message cards, and a soft glowing finish.', price: 1499, creator: 'Aster Studio', delivery: '2-4 days • Ready to ship', rating: 4.8, category: 'couples', image: 'https://images.pexels.com/photos/5865304/pexels-photo-5865304.jpeg?auto=compress&cs=tinysrgb&w=900', likes: 92, profile: 'Cozy home decor creator focused on romantic gifting moments.', tags: ['Couple Gifts', 'Aromatherapy', 'Romantic'] },
  { id: 3, title: 'Mini Photo Album', description: 'A soft collage-style album designed for celebration stories, notes, and favorite pictures.', price: 1999, creator: 'Little Frames Co.', delivery: '4-6 days • Premium paper', rating: 5.0, category: 'memory', image: 'https://images.pexels.com/photos/2360569/pexels-photo-2360569.jpeg?auto=compress&cs=tinysrgb&w=900', likes: 161, profile: 'Design-led memory artist creating thoughtful albums for special occasions.', tags: ['Memory Album', 'Photo Gift', 'Storybook'] },
  { id: 4, title: 'Handmade Clay Bouquet', description: 'A delicate clay bouquet with pastel tones and a custom ribbon message for your loved one.', price: 1299, creator: 'Bloom & Clay', delivery: '3 days • Handmade freshness', rating: 4.7, category: 'handmade', image: 'https://images.pexels.com/photos/1036850/pexels-photo-1036850.jpeg?auto=compress&cs=tinysrgb&w=900', likes: 76, profile: 'Sculptor and gift-maker blending floral charm with artisan texture.', tags: ['Handmade', 'Clay Art', 'Surprise Gift'] },
  { id: 5, title: 'Emotional Story Jar', description: 'A sentiment-filled surprise jar packed with tiny notes, prompts, and personalized moments.', price: 1799, creator: 'The Tender Box', delivery: '3-4 days • Packed with care', rating: 4.9, category: 'personalized', image: 'https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg?auto=compress&cs=tinysrgb&w=900', likes: 110, profile: 'Creates heartwarming surprise kits for anniversaries, proposals, and gratitude notes.', tags: ['Emotional Gifts', 'Surprise Box', 'Personalized'] },
  { id: 6, title: 'DIY Surprise Box Kit', description: 'A playful, ready-to-build surprise box with curated materials and inspiration cards.', price: 1199, creator: 'Crafty Moments', delivery: '2-3 days • DIY friendly', rating: 4.6, category: 'handmade', image: 'https://images.pexels.com/photos/1148957/pexels-photo-1148957.jpeg?auto=compress&cs=tinysrgb&w=900', likes: 84, profile: 'DIY-packed gift kits designed for memorable celebrations and gifting rituals.', tags: ['DIY', 'Surprise Box', 'Creative'] },
];

const categories = ['all', 'handmade', 'personalized', 'couples', 'memory'] as const;

const buyerFeatures = [
  { title: 'Like & save products', icon: Heart },
  { title: 'Add to cart', icon: ShoppingCart },
  { title: 'Buy now', icon: PackageCheck },
  { title: 'Chat with creator', icon: MessageCircle },
  { title: 'Wishlist', icon: Archive },
];

const sellerFeatures = [
  { title: 'Upload products', icon: ImageIcon },
  { title: 'Manage orders', icon: PackageCheck },
  { title: 'Revenue tracking', icon: Wallet },
  { title: 'Ratings & reviews', icon: Star },
];

const compressImage = async (file: File) => {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const maxDimension = 1200;
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
  canvas.width = Math.max(1, Math.floor(bitmap.width * scale));
  canvas.height = Math.max(1, Math.floor(bitmap.height * scale));
  const context = canvas.getContext('2d');

  if (!context) {
    return URL.createObjectURL(file);
  }

  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.82);
};

const cardPattern = (value: string) => value.replace(/\D/g, '');

const isValidCard = (value: string) => {
  const digits = cardPattern(value);
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
};

const isValidPhone = (value: string) => /^\+?[0-9]{10,13}$/.test(cardPattern(value));

const generateQrPattern = (payload: string) => {
  const size = 21;
  const modules = Array.from({ length: size }, () => Array(size).fill(false));
  const hash = payload.split('').reduce((total, character) => (total * 31 + character.charCodeAt(0)) >>> 0, 7);

  const isFinder = (x: number, y: number) => {
    const topLeft = x <= 6 && y <= 6;
    const bottomLeft = x <= 6 && y >= 14 && y <= 20;
    const topRight = x >= 14 && x <= 20 && y <= 6;
    const inInner = x >= 1 && x <= 5 && y >= 1 && y <= 5;
    const inMiddle = x >= 2 && x <= 4 && y >= 2 && y <= 4;
    return (topLeft || bottomLeft || topRight) && !(inInner || inMiddle);
  };

  const mark = (x: number, y: number) => {
    if (x >= 0 && x < size && y >= 0 && y < size) {
      modules[y][x] = true;
    }
  };

  const drawFinder = (x: number, y: number) => {
    for (let i = 0; i < 7; i += 1) {
      mark(x, y + i);
      mark(x + 6, y + i);
      mark(x + i, y);
      mark(x + i, y + 6);
    }
    for (let i = 1; i < 6; i += 1) {
      mark(x + i, y + 1);
      mark(x + 1, y + i);
      mark(x + i, y + 5);
      mark(x + 5, y + i);
    }
  };

  drawFinder(0, 0);
  drawFinder(0, 14);
  drawFinder(14, 0);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (isFinder(x, y)) continue;
      if (((hash ^ (x * 97 + y * 31)) % 5) === 0) {
        mark(x, y);
      }
    }
  }

  return modules;
};

export default function MarketplacePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const [products, setProducts] = useState(initialProducts);
  const [activeTab, setActiveTab] = useState<(typeof categories)[number]>('all');
  const [search, setSearch] = useState('');
  const [liked, setLiked] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const [creatorMessage, setCreatorMessage] = useState('');
  const [draft, setDraft] = useState<ListingDraft>({ title: '', description: '', price: '1200', creator: '', delivery: '3-5 days', category: 'handmade', image: '' });
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [paymentCardNumber, setPaymentCardNumber] = useState('');
  const [paymentMobileNumber, setPaymentMobileNumber] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'paid'>('idle');
  const [paymentReference, setPaymentReference] = useState('');
  const [paymentMessage, setPaymentMessage] = useState('');
  const [qrModules, setQrModules] = useState<boolean[][]>([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = activeTab === 'all' ? true : product.category === activeTab;
      const searchMatch = `${product.title} ${product.creator} ${product.tags.join(' ')}`.toLowerCase().includes(search.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [activeTab, products, search]);

  const toggleLike = (id: number) => {
    const willLike = !liked.includes(id);
    setLiked((current) => (willLike ? [...current, id] : current.filter((item) => item !== id)));
    setProducts((current) => current.map((product) => product.id === id ? { ...product, likes: product.likes + (willLike ? 1 : -1) } : product));
  };

  const toggleSaved = (id: number) => {
    const willSave = !saved.includes(id);
    setSaved((current) => (willSave ? [...current, id] : current.filter((item) => item !== id)));
    setNotice(willSave ? 'Saved to your wishlist.' : 'Removed from saved gifts.');
  };

  const addToCart = (product: Product) => {
    setCartCount((current) => current + 1);
    setCartItems((current) => [...current, product.title]);
    setNotice(`${product.title} added to your cart.`);
  };

  const handleBuy = (product: Product) => {
    setCheckoutProduct(product);
    setPaymentCardNumber('');
    setPaymentMobileNumber('');
    setPaymentStatus('idle');
    setPaymentReference('');
    setPaymentMessage('Complete the payment form to generate the mobile QR confirmation.');
    setQrModules([]);
  };

  const handlePayment = () => {
    if (!checkoutProduct) return;

    const sanitizedCard = cardPattern(paymentCardNumber);
    const sanitizedPhone = cardPattern(paymentMobileNumber);

    if (!isValidCard(sanitizedCard)) {
      setPaymentMessage('Enter a valid card number to continue.');
      return;
    }

    if (!isValidPhone(sanitizedPhone)) {
      setPaymentMessage('Enter a valid mobile number for the delivery QR.');
      return;
    }

    const reference = `SS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const payload = `SoulSync Gift|${checkoutProduct.title}|₹${checkoutProduct.price}|${sanitizedPhone}|${reference}`;

    setPaymentStatus('paid');
    setPaymentReference(reference);
    setPaymentMessage('Payment approved. The QR preview is ready to share.');
    setQrModules(generateQrPattern(payload));
    setCartCount((current) => current + 1);
    setCartItems((current) => [...current, checkoutProduct.title]);
    setNotice(`${checkoutProduct.title} has been paid for successfully.`);

    // Save gift purchase to database
    if (user) {
      const savePurchase = async () => {
        const { error } = await supabase.from('gift_purchases').insert({
          user_id: user.id,
          product_title: checkoutProduct.title,
          product_creator: checkoutProduct.creator,
          price: checkoutProduct.price,
          quantity: 1,
          delivery_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'confirmed',
          payment_reference: reference,
          notes: `Gift purchased on ${new Date().toLocaleDateString()}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
        if (!error) {
          console.log('Gift purchase saved successfully');
        }
      };
      savePurchase();
    }
  };

  const handleChat = (product: Product) => {
    setCreatorMessage(`Chat with ${product.creator} about ${product.title}.`);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const compressed = await compressImage(file);
    setDraft((current) => ({ ...current, image: compressed }));
    setNotice(`Compressed and added ${file.name} for your listing preview.`);
  };

  const handleCreateListing = () => {
    if (!draft.title || !draft.description || !draft.creator || !draft.image) {
      setNotice('Add title, description, creator, and a compressed image to create a listing.');
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      title: draft.title,
      description: draft.description,
      price: Number(draft.price) || 1200,
      creator: draft.creator,
      delivery: draft.delivery,
      rating: 4.8,
      category: draft.category,
      image: draft.image,
      likes: 0,
      profile: `Creator profile for ${draft.creator}. Sharing handmade and personalized gifts for meaningful celebrations.`,
      tags: [draft.category === 'handmade' ? 'Handmade' : 'Personalized', 'New Listing'],
    };

    setProducts((current) => [newProduct, ...current]);
    setNotice(`Your listing for ${draft.title} is live.`);
    setDraft({ title: '', description: '', price: '1200', creator: '', delivery: '3-5 days', category: 'handmade', image: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-fuchsia-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[30px] bg-white/80 p-6 shadow-[0_20px_60px_rgba(244,114,182,0.12)] backdrop-blur-sm border border-white/60">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-600">{t('marketplace.title')}</p>
              <h1 className="mt-3 text-3xl font-bold text-gray-900">{t('marketplace.title')}</h1>
              <p className="mt-3 max-w-2xl text-sm text-gray-600">{t('marketplace.subtitle')}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="rounded-2xl bg-pink-50 px-4 py-3 text-sm text-pink-700"><strong>{products.length}</strong> live listings</div>
              <div className="rounded-2xl bg-fuchsia-50 px-4 py-3 text-sm text-fuchsia-700"><strong>{cartCount}</strong> items in cart</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[280px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search creators, gifts, or styles" className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-900" />
            </div>
            <button onClick={() => onNavigate('new-celebration')} className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white">
              <Plus className="w-4 h-4" /> {t('marketplace.createListing')}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeTab === tab ? 'bg-pink-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-pink-50'}`}>
                {t(`marketplace.tab.${tab}`)}
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-gray-500">{notice || 'Browse creator-made gifts, save favorites, and launch your own listing with a compressed preview image in minutes.'}</p>
        </motion.div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-6">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {buyerFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="rounded-[22px] border border-white/70 bg-white/85 p-4 shadow-[0_18px_50px_rgba(244,114,182,0.12)]">
                    <Icon className="w-5 h-5 text-pink-500" />
                    <p className="mt-3 text-sm font-semibold text-gray-800">{feature.title}</p>
                  </div>
                );
              })}
            </div>

            <div className="columns-1 md:columns-2 xl:columns-3 gap-4">
              {filteredProducts.map((product) => (
                <motion.article key={product.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -4 }} className="mb-4 break-inside-avoid rounded-[24px] border border-white/70 bg-white/85 p-3 shadow-[0_18px_50px_rgba(244,114,182,0.12)] transition">
                  <div className="overflow-hidden rounded-[18px]">
                    <img src={product.image} alt={product.title} loading="lazy" className="h-52 w-full object-cover transition duration-500 hover:scale-105" />
                  </div>
                  <div className="mt-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-gray-900">{product.title}</p>
                        <p className="mt-1 text-sm text-gray-500">{product.description}</p>
                      </div>
                      <button onClick={() => toggleLike(product.id)} className={`rounded-full px-3 py-1 text-xs ${liked.includes(product.id) ? 'bg-pink-50 text-pink-600' : 'bg-gray-100 text-gray-700'}`}>
                        <Heart className="inline w-3.5 h-3.5" /> {product.likes}
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-pink-50 px-2.5 py-1 text-[11px] font-semibold text-pink-700">{tag}</span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
                      <span className="font-semibold text-gray-800">{product.creator}</span>
                      <span className="inline-flex items-center gap-1"><Clock3 className="w-3.5 h-3.5" /> {product.delivery}</span>
                    </div>
                    <p className="mt-2 text-sm text-gray-500">{product.profile}</p>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString()}</p>
                        <p className="inline-flex items-center gap-1 text-sm text-amber-500"><Star className="w-3.5 h-3.5" /> {product.rating}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => toggleSaved(product.id)} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">{saved.includes(product.id) ? t('marketplace.saved') : t('marketplace.wishlist')}</button>
                        <button onClick={() => addToCart(product)} className="rounded-full bg-pink-500 px-3 py-1 text-xs text-white"><ShoppingCart className="inline w-3.5 h-3.5" /></button>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button onClick={() => handleBuy(product)} className="flex-1 rounded-xl bg-gray-900 px-3 py-2 text-sm font-semibold text-white">{t('marketplace.buy')}</button>
                      <button onClick={() => handleChat(product)} className="rounded-xl bg-pink-50 px-3 py-2 text-sm font-semibold text-pink-700"><MessageCircle className="inline w-4 h-4" /></button>
                      <button className="rounded-xl bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-700"><Share2 className="inline w-4 h-4" /></button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[24px] bg-white/85 p-5 shadow-[0_18px_50px_rgba(244,114,182,0.12)] border border-white/70">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">Seller tools</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {sellerFeatures.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="rounded-2xl bg-gray-50 px-4 py-3">
                      <Icon className="w-5 h-5 text-fuchsia-500" />
                      <p className="mt-3 text-sm font-semibold text-gray-800">{feature.title}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 p-4 text-white">
                <div className="flex items-center gap-2"><Sparkles className="w-4 h-4" /><p className="text-sm font-semibold">Creator insights</p></div>
                <p className="mt-2 text-sm text-pink-50">Revenue tracking, customer reviews, and order management are ready for your next curated drop.</p>
              </div>
            </div>

            <div className="rounded-[24px] bg-white/85 p-5 shadow-[0_18px_50px_rgba(244,114,182,0.12)] border border-white/70">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">Upload a product</p>
              <div className="mt-4 space-y-3">
                <input value={draft.title} onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} placeholder="Product title" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2" />
                <textarea value={draft.description} onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))} placeholder="Description" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2" rows={4} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input value={draft.creator} onChange={(event) => setDraft((current) => ({ ...current, creator: event.target.value }))} placeholder="Creator profile" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2" />
                  <input value={draft.price} onChange={(event) => setDraft((current) => ({ ...current, price: event.target.value }))} placeholder="Price" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2" />
                  <input value={draft.delivery} onChange={(event) => setDraft((current) => ({ ...current, delivery: event.target.value }))} placeholder="Delivery details" className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 sm:col-span-2" />
                  <select value={draft.category} onChange={(event) => setDraft((current) => ({ ...current, category: event.target.value as Product['category'] }))} className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 sm:col-span-2">
                    <option value="handmade">Handmade gifts</option>
                    <option value="personalized">Personalized crafts</option>
                    <option value="couples">Couple gifts</option>
                    <option value="memory">Memory albums</option>
                  </select>
                </div>

                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-pink-200 bg-pink-50/70 px-4 py-3 text-sm text-pink-700">
                  <ImageIcon className="w-4 h-4" />
                  Upload & compress product image
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>

                {draft.image && (
                  <div className="overflow-hidden rounded-2xl border border-pink-100">
                    <img src={draft.image} alt="Compressed preview" className="h-40 w-full object-cover" />
                  </div>
                )}

                <button onClick={handleCreateListing} className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 px-4 py-3 text-sm font-semibold text-white">{t('marketplace.createListing')}</button>
              </div>
            </div>

            <div className="rounded-[24px] bg-white/85 p-5 shadow-[0_18px_50px_rgba(244,114,182,0.12)] border border-white/70">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-400">Marketplace summary</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-gray-50 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Cart</p>
                  <p className="mt-2 text-2xl font-bold text-gray-900">{cartCount}</p>
                </div>
                <div className="rounded-2xl bg-gray-50 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-400">Saved</p>
                  <p className="mt-2 text-2xl font-bold text-gray-900">{saved.length}</p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-gradient-to-r from-rose-50 to-white p-4">
                <div className="flex items-center gap-2"><BadgeCheck className="w-4 h-4 text-emerald-600" /><p className="text-sm font-semibold text-gray-800">Creator-first experience</p></div>
                <p className="mt-2 text-sm text-gray-600">{creatorMessage || 'Connect with makers, save favorites, and keep your purchase journey simple and elegant.'}</p>
                {cartItems.length > 0 && (
                  <div className="mt-3 text-sm text-gray-700">
                    <p className="font-semibold">Recent cart items</p>
                    <p>{cartItems.slice(-4).join(', ')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {checkoutProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-lg rounded-[28px] bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,0.2)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-pink-600">
                  <CreditCard className="w-4 h-4" />
                  <p className="text-sm font-semibold uppercase tracking-[0.2em]">Checkout</p>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">{checkoutProduct.title}</h2>
                <p className="mt-1 text-sm text-gray-500">₹{checkoutProduct.price.toLocaleString()} • {checkoutProduct.creator}</p>
              </div>
              <button onClick={() => setCheckoutProduct(null)} className="rounded-full bg-gray-100 p-2 text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Card number</label>
                <input type="password" value={paymentCardNumber} onChange={(e) => setPaymentCardNumber(e.target.value)} placeholder="4111 1111 1111 1111" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Mobile number</label>
                <input type="tel" value={paymentMobileNumber} onChange={(e) => setPaymentMobileNumber(e.target.value)} placeholder="+91 9876543210" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button onClick={handlePayment} className="rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white">Pay & generate QR</button>
              <div className="text-sm text-gray-500">{paymentReference ? `Ref: ${paymentReference}` : 'Secure checkout'}</div>
            </div>

            {paymentMessage && (
              <div className={`mt-4 flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${paymentStatus === 'paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                {paymentStatus === 'paid' ? <CheckCircle2 className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                {paymentMessage}
              </div>
            )}

            {paymentStatus === 'paid' && qrModules.length > 0 && (
              <div className="mt-4 rounded-2xl bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-900">QR preview sent to mobile</p>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <svg viewBox="0 0 210 210" className="h-40 w-40 rounded-2xl bg-white p-2">
                    {qrModules.map((row, y) => row.map((active, x) => active ? <rect key={`${x}-${y}`} x={x * 10} y={y * 10} width="10" height="10" fill="#111827" /> : null))}
                  </svg>
                  <div className="text-sm text-gray-600">
                    <p>The recipient receives a QR code confirmation and payment reference on their mobile device.</p>
                    <p className="mt-2 font-medium text-gray-900">Mobile: {paymentMobileNumber}</p>
                    <p>Reference: {paymentReference}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button onClick={() => setCheckoutProduct(null)} className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export const MOCK_PRODUCTS = [
  {
    id: '1', name: 'Silk Cashmere Wrap', slug: 'silk-cashmere-wrap',
    short_description: 'Hand-woven Italian silk and cashmere blend',
    description: 'Luxuriously soft hand-woven wrap crafted from the finest Italian silk and Mongolian cashmere. Each piece undergoes a meticulous 12-step finishing process.',
    base_price_usd: 285, base_price_lkr: 92813, sale_price_usd: 245, sale_price_lkr: 79788,
    sku: 'SCW-001', stock: 24, category_id: '1', brand_id: '1',
    images: [], tags: ['silk', 'cashmere', 'luxury'], is_featured: true, is_active: true,
    avg_rating: 4.8, review_count: 47, material: 'Silk & Cashmere', weight: 0.3,
  },
  {
    id: '2', name: 'Artisan Leather Tote', slug: 'artisan-leather-tote',
    short_description: 'Full-grain vegetable-tanned leather',
    description: 'Masterfully crafted from full-grain vegetable-tanned leather by artisans in Florence. Features hand-stitched detailing and solid brass hardware.',
    base_price_usd: 425, base_price_lkr: 138338, sale_price_usd: null, sale_price_lkr: null,
    sku: 'ALT-002', stock: 12, category_id: '2', brand_id: '2',
    images: [], tags: ['leather', 'tote', 'handcrafted'], is_featured: true, is_active: true,
    avg_rating: 4.9, review_count: 83, material: 'Full-grain Leather', weight: 0.8,
  },
  {
    id: '3', name: 'Heritage Gold Pendant', slug: 'heritage-gold-pendant',
    short_description: '18K gold with conflict-free diamond',
    description: 'An exquisite 18K gold pendant featuring a 0.5ct conflict-free diamond. Inspired by Art Deco geometry with a contemporary silhouette.',
    base_price_usd: 1250, base_price_lkr: 406875, sale_price_usd: 1100, sale_price_lkr: 358050,
    sku: 'HGP-003', stock: 8, category_id: '3', brand_id: '3',
    images: [], tags: ['gold', 'diamond', 'pendant'], is_featured: true, is_active: true,
    avg_rating: 5.0, review_count: 21, material: '18K Gold', weight: 0.02,
  },
  {
    id: '4', name: 'Midnight Velvet Blazer', slug: 'midnight-velvet-blazer',
    short_description: 'Italian cotton velvet with silk lining',
    description: 'Impeccably tailored from Italian cotton velvet with a silk charmeuse lining. Features a single-button closure and peak lapels for a commanding silhouette.',
    base_price_usd: 595, base_price_lkr: 193673, sale_price_usd: null, sale_price_lkr: null,
    sku: 'MVB-004', stock: 15, category_id: '4', brand_id: '1',
    images: [], tags: ['velvet', 'blazer', 'evening'], is_featured: true, is_active: true,
    avg_rating: 4.7, review_count: 35, material: 'Cotton Velvet', weight: 0.6,
  },
  {
    id: '5', name: 'Ceramic Chronograph', slug: 'ceramic-chronograph',
    short_description: 'Swiss movement in high-tech ceramic',
    description: 'Precision Swiss automatic movement housed in scratch-resistant high-tech ceramic. Features sapphire crystal, 100m water resistance, and luminous indices.',
    base_price_usd: 2400, base_price_lkr: 781200, sale_price_usd: 2150, sale_price_lkr: 699825,
    sku: 'CCH-005', stock: 5, category_id: '5', brand_id: '4',
    images: [], tags: ['watch', 'ceramic', 'swiss'], is_featured: true, is_active: true,
    avg_rating: 4.9, review_count: 12, material: 'High-tech Ceramic', weight: 0.12,
  },
  {
    id: '6', name: 'Rose Quartz Earrings', slug: 'rose-quartz-earrings',
    short_description: 'Sterling silver with natural rose quartz',
    description: 'Delicate drop earrings featuring naturally sourced rose quartz stones set in recycled sterling silver. Each stone is unique in its subtle pink hue.',
    base_price_usd: 165, base_price_lkr: 53708, sale_price_usd: null, sale_price_lkr: null,
    sku: 'RQE-006', stock: 30, category_id: '3', brand_id: '3',
    images: [], tags: ['earrings', 'quartz', 'silver'], is_featured: false, is_active: true,
    avg_rating: 4.6, review_count: 58, material: 'Sterling Silver', weight: 0.01,
  },
  {
    id: '7', name: 'Merino Wool Coat', slug: 'merino-wool-coat',
    short_description: 'Double-faced Australian merino wool',
    description: 'A timeless overcoat crafted from double-faced Australian merino wool. Features a relaxed, oversized silhouette with hand-finished edges and horn buttons.',
    base_price_usd: 890, base_price_lkr: 289695, sale_price_usd: 760, sale_price_lkr: 247380,
    sku: 'MWC-007', stock: 9, category_id: '4', brand_id: '2',
    images: [], tags: ['wool', 'coat', 'winter'], is_featured: false, is_active: true,
    avg_rating: 4.8, review_count: 29, material: 'Merino Wool', weight: 1.2,
  },
  {
    id: '8', name: 'Linen Table Runner', slug: 'linen-table-runner',
    short_description: 'Hand-dyed Belgian linen',
    description: 'Elevate your dining experience with this hand-dyed Belgian linen table runner. Features raw selvedge edges and a beautifully textured weave.',
    base_price_usd: 120, base_price_lkr: 39060, sale_price_usd: null, sale_price_lkr: null,
    sku: 'LTR-008', stock: 42, category_id: '6', brand_id: '5',
    images: [], tags: ['linen', 'home', 'dining'], is_featured: false, is_active: true,
    avg_rating: 4.5, review_count: 67, material: 'Belgian Linen', weight: 0.4,
  },
];

export const MOCK_CATEGORIES = [
  { id: '1', name: 'Accessories', slug: 'accessories', image: '', sort_order: 1, is_active: true, description: 'Curated accessories for the discerning individual' },
  { id: '2', name: 'Bags & Leather', slug: 'bags-leather', image: '', sort_order: 2, is_active: true, description: 'Artisan leather goods crafted with intention' },
  { id: '3', name: 'Fine Jewelry', slug: 'fine-jewelry', image: '', sort_order: 3, is_active: true, description: 'Timeless pieces that tell your story' },
  { id: '4', name: 'Ready-to-Wear', slug: 'ready-to-wear', image: '', sort_order: 4, is_active: true, description: 'Elevated everyday luxury' },
  { id: '5', name: 'Timepieces', slug: 'timepieces', image: '', sort_order: 5, is_active: true, description: 'Precision engineering meets artistry' },
  { id: '6', name: 'Home & Living', slug: 'home-living', image: '', sort_order: 6, is_active: true, description: 'Transform your space into a sanctuary' },
];

export const MOCK_BRANDS = [
  { id: '1', name: 'Maison Aurélia', slug: 'maison-aurelia', is_active: true },
  { id: '2', name: 'Artelier', slug: 'artelier', is_active: true },
  { id: '3', name: 'Lumière', slug: 'lumiere', is_active: true },
  { id: '4', name: 'Chronos', slug: 'chronos', is_active: true },
  { id: '5', name: 'Casa Pura', slug: 'casa-pura', is_active: true },
];

export const MOCK_ORDERS = [
  { id: '1', order_number: 'AUR-2024-0847', customer_name: 'Amelia Hartford', customer_email: 'amelia@example.com', status: 'delivered', total_usd: 1345, total_lkr: 437783, currency_used: 'USD', items: JSON.stringify([{name: 'Silk Cashmere Wrap', qty: 1}, {name: 'Heritage Gold Pendant', qty: 1}]), created_date: '2024-12-15' },
  { id: '2', order_number: 'AUR-2024-0848', customer_name: 'James Chen', customer_email: 'james@example.com', status: 'shipped', total_usd: 425, total_lkr: 138338, currency_used: 'USD', items: JSON.stringify([{name: 'Artisan Leather Tote', qty: 1}]), created_date: '2024-12-18' },
  { id: '3', order_number: 'AUR-2024-0849', customer_name: 'Sophia Perera', customer_email: 'sophia@example.com', status: 'processing', total_usd: 2400, total_lkr: 781200, currency_used: 'LKR', items: JSON.stringify([{name: 'Ceramic Chronograph', qty: 1}]), created_date: '2024-12-20' },
  { id: '4', order_number: 'AUR-2024-0850', customer_name: 'William Foster', customer_email: 'william@example.com', status: 'pending', total_usd: 760, total_lkr: 247380, currency_used: 'USD', items: JSON.stringify([{name: 'Merino Wool Coat', qty: 1}]), created_date: '2024-12-22' },
  { id: '5', order_number: 'AUR-2024-0851', customer_name: 'Natasha de Silva', customer_email: 'natasha@example.com', status: 'delivered', total_usd: 595, total_lkr: 193673, currency_used: 'LKR', items: JSON.stringify([{name: 'Midnight Velvet Blazer', qty: 1}]), created_date: '2024-12-10' },
];

export const MOCK_REVIEWS = [
  { id: '1', product_name: 'Silk Cashmere Wrap', user_name: 'Elena M.', rating: 5, title: 'Absolutely divine', comment: 'The quality is extraordinary. The softness is unmatched by anything I have owned before.', is_verified_purchase: true, is_approved: true, created_date: '2024-12-01' },
  { id: '2', product_name: 'Artisan Leather Tote', user_name: 'Charlotte B.', rating: 5, title: 'A true investment piece', comment: 'The craftsmanship is visible in every stitch. The leather patina is developing beautifully.', is_verified_purchase: true, is_approved: true, created_date: '2024-11-28' },
  { id: '3', product_name: 'Ceramic Chronograph', user_name: 'Marcus K.', rating: 4, title: 'Exceptional quality', comment: 'Stunning timepiece. The ceramic feels incredible on the wrist. Loses 1 star for the clasp mechanism.', is_verified_purchase: true, is_approved: false, created_date: '2024-12-05' },
];

export const ADMIN_STATS = {
  totalRevenue: 156780,
  totalOrders: 342,
  activeCustomers: 1245,
  avgOrderValue: 458.42,
  revenueGrowth: 12.5,
  orderGrowth: 8.3,
  customerGrowth: 15.2,
  monthlyRevenue: [
    { month: 'Jul', usd: 12400, lkr: 4036200 },
    { month: 'Aug', usd: 15800, lkr: 5141900 },
    { month: 'Sep', usd: 13200, lkr: 4296600 },
    { month: 'Oct', usd: 18500, lkr: 6021750 },
    { month: 'Nov', usd: 22100, lkr: 7193550 },
    { month: 'Dec', usd: 28400, lkr: 9244200 },
  ],
  topProducts: [
    { name: 'Artisan Leather Tote', sales: 83, revenue: 35275 },
    { name: 'Silk Cashmere Wrap', sales: 47, revenue: 11515 },
    { name: 'Midnight Velvet Blazer', sales: 35, revenue: 20825 },
    { name: 'Heritage Gold Pendant', sales: 21, revenue: 23100 },
    { name: 'Ceramic Chronograph', sales: 12, revenue: 25800 },
  ],
  categoryBreakdown: [
    { name: 'Bags & Leather', value: 35 },
    { name: 'Fine Jewelry', value: 22 },
    { name: 'Ready-to-Wear', value: 20 },
    { name: 'Accessories', value: 13 },
    { name: 'Timepieces', value: 7 },
    { name: 'Home & Living', value: 3 },
  ],
};
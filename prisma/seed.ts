import { db } from '../src/lib/db';

const categories = [
  {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest gadgets, phones, laptops, and smart devices',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
  },
  {
    name: 'Fashion',
    slug: 'fashion',
    description: 'Trendy clothing, shoes, and accessories for all occasions',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Furniture, decor, and essentials for your home',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
  },
  {
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    description: 'Gear and equipment for your active lifestyle',
    image: 'https://images.unsplash.com/photo-1461896836934-bd45ba24e622?w=400&h=300&fit=crop',
  },
  {
    name: 'Books & Media',
    slug: 'books-media',
    description: 'Bestselling books, music, movies, and digital media',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop',
  },
  {
    name: 'Beauty & Health',
    slug: 'beauty-health',
    description: 'Skincare, makeup, wellness products, and health essentials',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
  },
];

const products = [
  // Electronics
  {
    name: 'ProVision 4K Ultra HD Smart TV',
    slug: 'provision-4k-ultra-hd-smart-tv',
    description: 'Experience cinema-quality visuals with our ProVision 4K Ultra HD Smart TV. Featuring HDR10+ support, Dolby Atmos sound, and a sleek bezel-less design. Built-in streaming apps include Netflix, Hulu, and Disney+. Perfect for movie nights and gaming sessions.',
    price: 699.99,
    originalPrice: 899.99,
    images: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1574345795417-07969c0ce717?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 45,
    rating: 4.7,
    reviewCount: 2341,
    featured: true,
  },
  {
    name: 'AeroBook Pro Laptop 16"',
    slug: 'aerobook-pro-laptop-16',
    description: 'Power meets elegance with the AeroBook Pro. M3 Pro chip, 16GB unified memory, 512GB SSD, and a stunning 16-inch Liquid Retina XDR display. Up to 22 hours of battery life for all-day productivity.',
    price: 1499.99,
    originalPrice: 1799.99,
    images: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 30,
    rating: 4.8,
    reviewCount: 5621,
    featured: true,
  },
  {
    name: 'SoundWave Pro Wireless Earbuds',
    slug: 'soundwave-pro-wireless-earbuds',
    description: 'Immerse yourself in pure sound with SoundWave Pro. Active Noise Cancellation, 36-hour total battery, IPX5 water resistance, and crystal-clear call quality. Premium comfort fit for all-day wear.',
    price: 149.99,
    originalPrice: 199.99,
    images: 'https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 200,
    rating: 4.5,
    reviewCount: 8932,
    featured: true,
  },
  {
    name: 'PixelMax Pro Smartphone',
    slug: 'pixelmax-pro-smartphone',
    description: 'The ultimate smartphone experience. 6.7" AMOLED 120Hz display, 108MP triple camera system with AI photography, 5000mAh battery with 65W fast charging, and 256GB storage. Capture every moment in stunning detail.',
    price: 899.99,
    originalPrice: 999.99,
    images: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 80,
    rating: 4.6,
    reviewCount: 3456,
    featured: true,
  },
  {
    name: 'GameForce X Console',
    slug: 'gameforce-x-console',
    description: 'Next-gen gaming starts here. 4K gaming at 120fps, 1TB custom SSD, ray tracing, and backward compatibility with thousands of titles. Includes one wireless controller and HDMI cable.',
    price: 499.99,
    originalPrice: null,
    images: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 15,
    rating: 4.9,
    reviewCount: 12890,
    featured: true,
  },
  {
    name: 'TechPad Air 12" Tablet',
    slug: 'techpad-air-12-tablet',
    description: 'Your creative companion. 12-inch Liquid Retina display, M2 chip, 8GB RAM, 256GB storage, and Apple Pencil support. Perfect for drawing, note-taking, and media consumption.',
    price: 799.99,
    originalPrice: 899.99,
    images: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 60,
    rating: 4.7,
    reviewCount: 4213,
    featured: false,
  },
  {
    name: 'SmartWatch Ultra 2',
    slug: 'smartwatch-ultra-2',
    description: 'The most rugged and capable smartwatch. Titanium case, precision dual-frequency GPS, up to 36 hours of battery life, 100m water resistance. Track your adventures with confidence.',
    price: 399.99,
    originalPrice: 449.99,
    images: 'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 120,
    rating: 4.6,
    reviewCount: 6789,
    featured: false,
  },
  {
    name: 'HomePod Mini Smart Speaker',
    slug: 'homepod-mini-smart-speaker',
    description: 'Room-filling sound in a compact design. Siri voice assistant, smart home hub, intercom feature, and multi-room audio. Available in 5 vibrant colors.',
    price: 99.99,
    originalPrice: null,
    images: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 300,
    rating: 4.4,
    reviewCount: 5432,
    featured: false,
  },

  // Fashion
  {
    name: 'Classic Leather Crossbody Bag',
    slug: 'classic-leather-crossbody-bag',
    description: 'Timeless elegance meets modern functionality. Premium full-grain leather, adjustable strap, multiple compartments, and RFID-blocking pocket. Available in Black, Cognac, and Burgundy.',
    price: 129.99,
    originalPrice: 179.99,
    images: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 85,
    rating: 4.6,
    reviewCount: 1567,
    featured: true,
  },
  {
    name: 'Ultra Comfort Running Shoes',
    slug: 'ultra-comfort-running-shoes',
    description: 'Run further, run faster. CloudFoam midsole technology, breathable mesh upper, rubber outsole for superior grip, and reflective details for visibility. Weighing only 8.5oz per shoe.',
    price: 119.99,
    originalPrice: 149.99,
    images: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 150,
    rating: 4.5,
    reviewCount: 3214,
    featured: true,
  },
  {
    name: 'Premium Cotton Casual Shirt',
    slug: 'premium-cotton-casual-shirt',
    description: 'Effortless style for every occasion. 100% organic cotton, wrinkle-resistant finish, tailored fit, and mother-of-pearl buttons. Machine washable for easy care.',
    price: 59.99,
    originalPrice: 79.99,
    images: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 200,
    rating: 4.3,
    reviewCount: 876,
    featured: false,
  },
  {
    name: 'Vintage Denim Jacket',
    slug: 'vintage-denim-jacket',
    description: 'Classic American style reimagined. Premium selvedge denim, vintage wash, brass hardware, and a relaxed fit. Gets better with every wear.',
    price: 89.99,
    originalPrice: 119.99,
    images: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 75,
    rating: 4.4,
    reviewCount: 1234,
    featured: false,
  },

  // Home & Living
  {
    name: 'Ergonomic Office Chair Pro',
    slug: 'ergonomic-office-chair-pro',
    description: 'Work in comfort all day long. Adjustable lumbar support, breathable mesh back, 4D armrests, tilt mechanism with lock, and a weight capacity of 300lbs. BIFMA certified.',
    price: 349.99,
    originalPrice: 499.99,
    images: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1589364235049-6485937817f3?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 40,
    rating: 4.8,
    reviewCount: 4567,
    featured: true,
  },
  {
    name: 'Artisan Ceramic Planter Set',
    slug: 'artisan-ceramic-planter-set',
    description: 'Bring nature indoors with style. Set of 3 hand-crafted ceramic planters in graduated sizes. Drainage holes included, comes with bamboo saucers. Matte white finish with subtle texture.',
    price: 44.99,
    originalPrice: 59.99,
    images: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 180,
    rating: 4.5,
    reviewCount: 987,
    featured: false,
  },
  {
    name: 'Luxury Egyptian Cotton Sheet Set',
    slug: 'luxury-egyptian-cotton-sheet-set',
    description: 'Sleep like royalty. 1000 thread count Egyptian cotton, sateen weave, deep pocket fitted sheet (up to 18"), and OEKO-TEX certified. Set includes flat sheet, fitted sheet, and 4 pillowcases.',
    price: 119.99,
    originalPrice: 179.99,
    images: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 95,
    rating: 4.7,
    reviewCount: 2103,
    featured: false,
  },
  {
    name: 'Smart LED Desk Lamp',
    slug: 'smart-led-desk-lamp',
    description: 'Illuminate your workspace intelligently. 5 color temperatures, 10 brightness levels, wireless charging base, USB-C port, and app control. Memory function and timer included.',
    price: 79.99,
    originalPrice: 99.99,
    images: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1534105615256-13940a56ff44?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 220,
    rating: 4.4,
    reviewCount: 1543,
    featured: false,
  },

  // Sports & Outdoors
  {
    name: 'TrailMaster Pro Hiking Boots',
    slug: 'trailmaster-pro-hiking-boots',
    description: 'Conquer any terrain. Waterproof Gore-Tex membrane, Vibram outsole, ankle support system, and cushioned insole. Designed for multi-day hikes in all conditions.',
    price: 189.99,
    originalPrice: 229.99,
    images: 'https://images.unsplash.com/photo-1520219306100-ec4afeeefe58?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1544957992-20514f595d6f?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 65,
    rating: 4.6,
    reviewCount: 2345,
    featured: true,
  },
  {
    name: 'Yoga Essential Kit',
    slug: 'yoga-essential-kit',
    description: 'Everything you need for your practice. Premium 6mm non-slip mat, 2 cork blocks, 8ft cotton strap, and a carrying bag. Eco-friendly materials, latex-free.',
    price: 69.99,
    originalPrice: 89.99,
    images: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 130,
    rating: 4.5,
    reviewCount: 1876,
    featured: false,
  },
  {
    name: 'Carbon Fiber Road Bike',
    slug: 'carbon-fiber-road-bike',
    description: 'Engineered for speed. Full carbon frame and fork, Shimano 105 groupset, hydraulic disc brakes, and aero-optimized tubing. Weighs only 18.5lbs. Race-ready out of the box.',
    price: 1999.99,
    originalPrice: 2499.99,
    images: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 10,
    rating: 4.9,
    reviewCount: 567,
    featured: true,
  },
  {
    name: 'Insulated Water Bottle 32oz',
    slug: 'insulated-water-bottle-32oz',
    description: 'Keep your drinks at the perfect temperature. Double-wall vacuum insulation keeps drinks cold for 24 hours or hot for 12. BPA-free, leak-proof lid, and fits standard cup holders.',
    price: 34.99,
    originalPrice: null,
    images: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1523362628745-0c100fc988a8?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 500,
    rating: 4.3,
    reviewCount: 4321,
    featured: false,
  },

  // Books & Media
  {
    name: 'The Art of Innovation',
    slug: 'the-art-of-innovation',
    description: 'A groundbreaking guide to fostering creativity and driving innovation in any organization. Written by a former IDEO partner, this book reveals the strategies behind the world\'s most innovative companies.',
    price: 24.99,
    originalPrice: 29.99,
    images: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 350,
    rating: 4.6,
    reviewCount: 3456,
    featured: false,
  },
  {
    name: 'Mastering Data Science',
    slug: 'mastering-data-science',
    description: 'From beginner to expert in data science. Covers Python, machine learning, deep learning, and real-world case studies. Over 500 pages of practical knowledge with hands-on exercises.',
    price: 39.99,
    originalPrice: 49.99,
    images: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 200,
    rating: 4.7,
    reviewCount: 1234,
    featured: false,
  },
  {
    name: 'Vinyl Record Player Retro',
    slug: 'vinyl-record-player-retro',
    description: 'Vintage aesthetics, modern sound. Built-in Bluetooth speaker, 3-speed turntable (33/45/78 RPM), headphone jack, and RCA output. Walnut wood finish with dust cover.',
    price: 149.99,
    originalPrice: 199.99,
    images: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 45,
    rating: 4.4,
    reviewCount: 876,
    featured: true,
  },

  // Beauty & Health
  {
    name: 'HydraGlow Vitamin C Serum',
    slug: 'hydraglow-vitamin-c-serum',
    description: 'Transform your skin with our best-selling serum. 20% Vitamin C, Hyaluronic Acid, and Vitamin E. Brightens, firms, and protects. Dermatologist tested, cruelty-free, and vegan.',
    price: 34.99,
    originalPrice: 44.99,
    images: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 400,
    rating: 4.5,
    reviewCount: 6789,
    featured: true,
  },
  {
    name: 'Aromatherapy Essential Oil Set',
    slug: 'aromatherapy-essential-oil-set',
    description: 'Pure relaxation in a box. 6 therapeutic-grade essential oils: Lavender, Eucalyptus, Peppermint, Tea Tree, Orange, and Lemongrass. Steam distilled, no additives.',
    price: 29.99,
    originalPrice: 39.99,
    images: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1545208556-56c6555b6d4b?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 250,
    rating: 4.3,
    reviewCount: 2345,
    featured: false,
  },
  {
    name: 'Smart Body Composition Scale',
    slug: 'smart-body-composition-scale',
    description: 'Know your body inside out. Measures 13 body metrics including weight, BMI, body fat, muscle mass, and water percentage. Syncs with Apple Health and Google Fit. Supports up to 8 users.',
    price: 49.99,
    originalPrice: 69.99,
    images: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=600&fit=crop,https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&h=600&fit=crop',
    categoryId: '',
    stock: 170,
    rating: 4.4,
    reviewCount: 3456,
    featured: false,
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Create categories
  const categoryRecords: Awaited<ReturnType<typeof db.category.create>>[] = [];
  for (const cat of categories) {
    const record = await db.category.create({ data: cat });
    categoryRecords.push(record);
    console.log(`  ✅ Created category: ${cat.name}`);
  }

  // Map category slugs to IDs
  const categoryMap: Record<string, string> = {};
  categoryRecords.forEach((c) => {
    categoryMap[c.slug] = c.id;
  });

  // Assign category IDs to products
  const categorySlugMap: Record<number, string> = {
    0: 'electronics',
    1: 'electronics',
    2: 'electronics',
    3: 'electronics',
    4: 'electronics',
    5: 'electronics',
    6: 'electronics',
    7: 'electronics',
    8: 'fashion',
    9: 'fashion',
    10: 'fashion',
    11: 'fashion',
    12: 'home-living',
    13: 'home-living',
    14: 'home-living',
    15: 'home-living',
    16: 'sports-outdoors',
    17: 'sports-outdoors',
    18: 'sports-outdoors',
    19: 'sports-outdoors',
    20: 'books-media',
    21: 'books-media',
    22: 'books-media',
    23: 'beauty-health',
    24: 'beauty-health',
    25: 'beauty-health',
  };

  // Create products
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const slug = categorySlugMap[i];
    if (!slug) continue;
    product.categoryId = categoryMap[slug];
    await db.product.create({ data: product as any });
    console.log(`  ✅ Created product: ${product.name}`);
  }

  console.log('\n🎉 Seeding complete!');
  console.log(`  Categories: ${categoryRecords.length}`);
  console.log(`  Products: ${products.length}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });

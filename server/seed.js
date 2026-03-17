const mongoose = require('mongoose')
const dotenv   = require('dotenv')
const Product  = require('./models/Product')

dotenv.config()

const products = [
  {
    name: 'Urban Shadow Tee',
    description:
      'A sleek, minimalist tee inspired by the urban underground. Cut from 100% organic cotton with a slightly oversized fit. Perfect for layering or wearing solo. This is not just a shirt — it\'s a statement.',
    price: 49,
    originalPrice: 69,
    colors: [
      { name: 'Black', hex: '#1a1a1a' },
      { name: 'Charcoal', hex: '#333333' },
      { name: 'Cyan', hex: '#00d4ff' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'graphic',
    stock: 80,
    rating: 4.8,
    isFeatured: true,
    isNew: true,
    tags: ['urban', 'black', 'minimal', 'bestseller'],
    reviews: [
      { name: 'Alex K.', rating: 5, comment: 'Incredible quality. The fit is perfect and the material is super soft. I\'ve worn it to death and it still looks new.' },
      { name: 'Jordan M.', rating: 5, comment: 'Best tee I have ever worn. Worth every penny. The color is deep and rich, exactly as pictured.' },
      { name: 'Sam T.', rating: 4, comment: 'Love the design. Runs slightly large so size down. Will definitely buy again in other colors.' },
    ],
  },
  {
    name: 'Neon Pulse Tee',
    description:
      'Pulse with the energy of neon. This tee features a striking cyan-infused design that catches every eye. Made from premium Pima cotton for unmatched softness. Stand out from the crowd with the Neon Pulse.',
    price: 59,
    originalPrice: 79,
    colors: [
      { name: 'Cyan', hex: '#00d4ff' },
      { name: 'Electric Blue', hex: '#0077ff' },
      { name: 'Black', hex: '#111111' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'graphic',
    stock: 50,
    rating: 4.9,
    isFeatured: true,
    isNew: false,
    tags: ['neon', 'cyan', 'electric', 'bold'],
    reviews: [
      { name: 'Casey P.', rating: 5, comment: 'This tee is absolutely fire. Gets compliments everywhere I go. The cyan color is so vivid in person.' },
      { name: 'River J.', rating: 5, comment: 'Obsessed with this. The fabric is luxurious and the color is even better in person. My new favorite tee.' },
    ],
  },
  {
    name: 'Violet Storm Tee',
    description:
      'Channel the storm with this deep violet masterpiece. The color shifts subtly in different lighting, creating an almost mystical effect. Premium 220gsm cotton construction ensures lasting quality.',
    price: 55,
    originalPrice: 75,
    colors: [
      { name: 'Purple', hex: '#a855f7' },
      { name: 'Deep Violet', hex: '#7c3aed' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    category: 'minimal',
    stock: 35,
    rating: 4.7,
    isFeatured: true,
    isNew: false,
    tags: ['purple', 'violet', 'minimal', 'premium'],
    reviews: [
      { name: 'Morgan A.', rating: 5, comment: 'The purple is absolutely gorgeous. Deep and rich, not at all garish. Super comfortable too.' },
    ],
  },
  {
    name: 'Arctic White Tee',
    description:
      'Clean, crisp, and cold as ice. The Arctic White Tee is your blank canvas — pure, untouched, and effortlessly cool. Heavyweight 240gsm organic cotton that holds its shape wash after wash.',
    price: 45,
    originalPrice: 65,
    colors: [
      { name: 'Arctic White', hex: '#f5f5f5' },
      { name: 'Cream', hex: '#fffde7' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'minimal',
    stock: 65,
    rating: 4.6,
    isFeatured: true,
    isNew: true,
    tags: ['white', 'minimal', 'clean', 'classic'],
    reviews: [],
  },
  {
    name: 'Ember Red Tee',
    description:
      'Feel the heat. The Ember Red Tee is a blazing statement piece that demands attention. Deep red tones with a slight vintage wash give it authentic character that gets better with every wear.',
    price: 52,
    originalPrice: 72,
    colors: [
      { name: 'Ember Red', hex: '#ef4444' },
      { name: 'Dark Red', hex: '#b91c1c' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'graphic',
    stock: 40,
    rating: 4.5,
    isFeatured: false,
    isNew: false,
    tags: ['red', 'bold', 'graphic', 'vintage'],
    reviews: [],
  },
  {
    name: 'Forest Ghost Tee',
    description:
      'Disappear into the forest. This deep green tee has a washed-out, ghostly quality that makes every garment unique. Made with eco-dye process for reduced environmental impact.',
    price: 48,
    originalPrice: 68,
    colors: [
      { name: 'Forest Green', hex: '#22c55e' },
      { name: 'Sage', hex: '#6b7c5c' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    category: 'minimal',
    stock: 25,
    rating: 4.4,
    isFeatured: false,
    isNew: true,
    tags: ['green', 'forest', 'eco', 'minimal'],
    reviews: [],
  },
  {
    name: 'Desert Sand Tee',
    description:
      'The Desert Sand Tee brings warm, earthy tones to your wardrobe. Lightweight and breathable — made for long days and hotter climates. The subtle texture adds visual depth.',
    price: 42,
    originalPrice: 62,
    colors: [
      { name: 'Desert Sand', hex: '#d4b896' },
      { name: 'Warm Tan', hex: '#c9a87c' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'basic',
    stock: 90,
    rating: 4.3,
    isFeatured: false,
    isNew: false,
    tags: ['beige', 'sand', 'neutral', 'casual'],
    reviews: [],
  },
  {
    name: 'Midnight Blue Tee',
    description:
      'Deep as the night sky, rich as the deep ocean. The Midnight Blue Tee has a subtle sheen that makes it stand out in any lighting. Our most versatile piece yet — dress it up or down.',
    price: 56,
    originalPrice: 76,
    colors: [
      { name: 'Midnight Blue', hex: '#1e3a8a' },
      { name: 'Navy', hex: '#1e40af' },
      { name: 'Cyan', hex: '#00d4ff' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'graphic',
    stock: 55,
    rating: 4.7,
    isFeatured: false,
    isNew: true,
    tags: ['navy', 'blue', 'midnight', 'versatile'],
    reviews: [],
  },
]

async function seedDatabase() {
  try {
    console.log('🌱 Connecting to database...')
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log('✅ Connected to MongoDB')

    // Clear existing products
    await Product.deleteMany({})
    console.log('🗑️  Cleared existing products')

    // Insert seed data
    const inserted = await Product.insertMany(products)
    console.log(`✅ Seeded ${inserted.length} products:`)
    inserted.forEach((p) => console.log(`   • ${p.name} — $${p.price}`))

    console.log('\n🦛 Seed complete! Your Hippo store is ready.')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err.message)
    process.exit(1)
  }
}

seedDatabase()

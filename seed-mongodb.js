import "dotenv/config";
import { MongoClient } from 'mongodb';

const uri = process.env.DATABASE_URL || "mongodb+srv://eslamabdullatif21_db_user:whqHL67PTr4ikyja@cluster0.jpwsjwm.mongodb.net/water_database?retryWrites=true&w=majority&appName=Cluster0";

const products = [
  {
    name: "قاروره مياه أحد ٥ جالون ( 18.9لتر ) مملوءة",
    price: 25,
    image: "/product1.png",
    category: "قوارير مياه",
    description:
      "قاروره مياه أحد عالية الجودة سعة 5 جالون (18.9 لتر) مملوءة بالمياه النقية المعبأة وفقاً لأعلى معايير الجودة والسلامة من مصادر المدينة المنورة الطبيعية.",
    inStock: true,
    featured: true,
    displayOrder: 1,
    showInFeaturedGrid: true,
    showInShowcase: true,
  },
  {
    name: "قارورة مياه أحد 4 جالون (16 لتر )",
    price: 6,
    image: "/product2.png",
    category: "قوارير مياه",
    description:
      "قاروره مياه أحد شفافة سعة 4 جالون (16 لتر) مصنوعة من مواد عالية الجودة (استخدام مره واحده ).",
    inStock: true,
    featured: true,
    displayOrder: 2,
    showInFeaturedGrid: true,
    showInShowcase: true,
  },
  {
    name: "قارورة مياه أحد 4 جالون (16 لتر )",
    price: 5,
    image: "/product3.png",
    category: "قوارير مياه",
    description:
      "قاروره مياه أحد سعة 4 جالون (16 لتر) مصنوعة من مواد عالية الجودة (استخدام مره واحده ).",
    inStock: true,
    featured: true,
    displayOrder: 3,
    showInFeaturedGrid: true,
    showInShowcase: true,
  },
  {
    name: "مضخة مياه أحد",
    price: 85,
    image: "/md5at.png",
    category: "اضافات مميزه",
    description:
      "مضخة مياه أحد عالية الجودة مصممة خصيصاً لقوارير المياه. سهلة التركيب والاستخدام، توفر تدفق مياه مثالي وآمن للاستخدام اليومي.",
    inStock: true,
    featured: true,
    displayOrder: 4,
    showInFeaturedGrid: true,
    showInShowcase: true,
  },
  {
    name: "براد مياه أحد",
    price: 450,
    image: "/brad.png",
    category: "اضافات مميزه",
    description:
      "براد مياه أحد الكهربائي بتقنية التبريد السريع. يوفر مياه باردة ومنعشة على مدار الساعة مع تصميم أنيق وموفر للطاقة.",
    inStock: true,
    featured: true,
    displayOrder: 5,
    showInFeaturedGrid: true,
    showInShowcase: true,
  },
  {
    name: "دفتر كوبونات فئة ٢٥ ورقة مياه أحد",
    price: 160,
    image: "/product7.png",
    category: "كوبونات",
    description:
      "دفتر كوبونات مياه أحد يحتوي على 25 ورقة، شامل الضريبة. يوفر لك طريقة مريحة للحصول على المياه في المدينة المنورة.",
    inStock: true,
    featured: false,
    bestSeller: true,
    displayOrder: 6,
    showInFeaturedGrid: false,
    showInShowcase: false,
  },
  {
    name: "دفتر كوبونات فئة ٥٠ ورقة مياه أحد",
    price: 305,
    image: "/product6.png",
    category: "كوبونات",
    description:
      "دفتر كوبونات مياه أحد يحتوي على 50 ورقة، شامل الضريبة. خيار اقتصادي للعائلات في المدينة المنورة.",
    inStock: true,
    featured: false,
    displayOrder: 7,
    showInFeaturedGrid: false,
    showInShowcase: false,
  },
  {
    name: "دفتر كوبونات ١٠٠ ورقة مياه أحد",
    price: 575,
    image: "/product5.png",
    category: "كوبونات",
    description:
      "دفتر كوبونات مياه أحد يحتوي على 100 ورقة، شامل الضريبة. الخيار الأمثل للشركات والمؤسسات في المدينة المنورة.",
    inStock: true,
    featured: false,
    displayOrder: 8,
    showInFeaturedGrid: false,
    showInShowcase: false,
  },
];

async function main() {
  console.log("🚀 Starting MongoDB seeding...");
  
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");
    
    const db = client.db('water_database');
    const productsCollection = db.collection('products');
    
    // Clear existing products to avoid duplicates
    await productsCollection.deleteMany({});
    console.log("🗑️ Cleared existing products");
    
    // Add timestamps to products
    const productsWithTimestamps = products.map(product => ({
      ...product,
      createdAt: new Date(),
      updatedAt: new Date()
    }));
    
    // Insert products
    const result = await productsCollection.insertMany(productsWithTimestamps);
    console.log(`✅ Inserted ${result.insertedCount} products`);
    
    // List inserted products
    const insertedProducts = await productsCollection.find({}).toArray();
    console.log("📦 Products inserted:");
    insertedProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - $${product.price} (ID: ${product._id})`);
    });
    
    console.log("🎉 Seeding completed successfully!");
    
  } catch (error) {
    console.error("❌ Seeding failed:", error);
  } finally {
    await client.close();
    console.log("🔌 Database connection closed");
  }
}

main();

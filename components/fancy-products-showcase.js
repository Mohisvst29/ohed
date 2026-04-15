"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  Star,
  ArrowLeft,
  Sparkles,
  Eye,
  CheckCircle,
  TrendingUp,
  Plus,
  Minus,
} from "lucide-react";
import { addToCart } from "@/lib/cart";
import { useRouter } from "next/navigation";

export default function FancyProductsShowcase() {
  const [products, setProducts] = useState([]);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [particles, setParticles] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const allProducts = await response.json();

      // Filter products that should show in showcase and sort by main displayOrder
      const showcaseProducts = allProducts
        .filter((product) => product.showInShowcase)
        .sort((a, b) => {
          const orderA = a.displayOrder || 999;
          const orderB = b.displayOrder || 999;
          if (orderA === orderB) {
            return a.id - b.id; // Secondary sort by id
          }
          return orderA - orderB;
        });

      setProducts(showcaseProducts);

      // Initialize quantities for each product
      const initialQuantities = {};
      showcaseProducts.forEach((product) => {
        initialQuantities[product.id] = 1;
      });
      setQuantities(initialQuantities);

      // Generate particles only on client side to avoid hydration mismatch
      const generatedParticles = [...Array(20)].map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 3}s`,
        animationDuration: `${3 + Math.random() * 2}s`,
      }));
      setParticles(generatedParticles);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const showSuccessPopup = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    const quantity = quantities[product.id] || 1;
    addToCart(product, quantity);
    showSuccessPopup(
      `تم إضافة ${quantity} من ${product.name} إلى السلة بنجاح!`
    );
  };

  const handleBuyNow = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    const quantity = quantities[product.id] || 1;
    addToCart(product, quantity);
    showSuccessPopup("تم إضافة المنتج! جاري التوجه للدفع...");
    setTimeout(() => {
      router.push("/checkout");
    }, 1500);
  };

  const increaseQuantity = (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 1) + 1,
    }));
  };

  const decreaseQuantity = (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) - 1),
    }));
  };

  if (loading) {
    return (
      <section
        className="py-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden"
        dir="rtl"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#E7267E] mx-auto"></div>
            <p className="mt-4 text-white">جاري تحميل المنتجات...</p>
          </div>
        </div>
      </section>
    );
  }

  // Don't render the section if no products are set to show in showcase
  if (products.length === 0) {
    return null;
  }

  return (
    <section
      className="py-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden"
      dir="rtl"
    >
      {/* Simple Bottom Popup */}
      {showPopup && (
        <div className="fixed bottom-4 left-4 right-4 z-50 animate-slide-up">
          <div className="bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg flex items-center justify-between max-w-md mx-auto">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 ml-3" />
              <span className="font-medium">{popupMessage}</span>
            </div>
          </div>
        </div>
      )}

      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#E7267E]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-bounce"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.animationDelay,
              animationDuration: particle.animationDuration,
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-xl rounded-full px-8 py-4 mb-10 border border-white/20">
            <Sparkles className="h-6 w-6 text-[#E7267E] ml-3 animate-spin" />
            <span className="text-white font-bold text-xl">
              مجموعة منتجاتنا المميزة
            </span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight">
            اكتشف
            <span className="block bg-gradient-to-r from-[#E7267E] via-pink-400 to-purple-400 bg-clip-text text-transparent">
              الجودة الحقيقية
            </span>
          </h2>
          <p className="text-2xl md:text-3xl text-gray-300 max-w-5xl mx-auto leading-relaxed font-light">
            مجموعة شاملة من قوارير المياه والكوبونات المصممة خصيصاً لتلبية
            احتياجاتكم في المدينة المنورة
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group relative"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl hover:shadow-3xl transition-all duration-700 hover:-translate-y-6 hover:scale-105 overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#E7267E]/20 via-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>

                {/* Product Image */}
                <div className="relative z-10 mb-8">
                  <div className="relative h-[347px] bg-gradient-to-br from-white/10 to-white/5 rounded-2xl overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover p-3 group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Best Seller Banner */}
                    {product.bestSeller && (
                      <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse z-20">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          <span>اكثر مبيعا</span>
                        </div>
                      </div>
                    )}

                    {/* Featured Badge */}
                    {product.featured && !product.bestSeller && (
                      <div className="absolute top-3 right-3 bg-gradient-to-r from-[#E7267E] to-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                        مميز
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="bg-white/90 rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-500">
                        <Eye className="h-8 w-8 text-[#E7267E]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="relative z-10 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#E7267E] transition-colors duration-500">
                    {product.name}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-white transition-colors duration-500 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="text-3xl font-black bg-gradient-to-r from-[#E7267E] to-pink-400 bg-clip-text text-transparent mb-8">
                    {product.price} ريال
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-yellow-400 fill-current mx-1 animate-pulse"
                        style={{ animationDelay: `${i * 100}ms` }}
                      />
                    ))}
                    <span className="text-gray-400 mr-2">(5.0)</span>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <span className="text-white font-semibold">الكمية:</span>
                    <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => decreaseQuantity(product.id, e)}
                        className="px-3 py-2 text-white hover:bg-white/20 hover:text-white border-0"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="px-4 py-2 font-bold text-lg text-white bg-white/10">
                        {quantities[product.id] || 1}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => increaseQuantity(product.id, e)}
                        className="px-3 py-2 text-white hover:bg-white/20 hover:text-white border-0"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-4">
                    <Button
                      onClick={(e) => handleAddToCart(product, e)}
                      className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105"
                    >
                      <ShoppingCart className="h-5 w-5 ml-2" />
                      أضف للسلة ({quantities[product.id] || 1})
                    </Button>
                    <Button
                      onClick={(e) => handleBuyNow(product, e)}
                      className={`w-full text-white py-3 text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                        product.bestSeller
                          ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                          : "bg-gradient-to-r from-[#E7267E] to-pink-600 hover:from-[#d91a6e] hover:to-pink-700"
                      }`}
                    >
                      شراء الآن ({quantities[product.id] || 1})
                    </Button>
                  </div>
                </div>

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"></div>
              </div>

              {/* Glow Effect */}
              <div
                className={`absolute inset-0 rounded-3xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-700 -z-10 ${
                  product.bestSeller
                    ? "bg-gradient-to-br from-orange-500/30 to-red-500/30"
                    : "bg-gradient-to-br from-[#E7267E]/30 to-purple-500/30"
                }`}
              ></div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-[#E7267E] to-pink-600 hover:from-[#d91a6e] hover:to-pink-700 text-white px-12 py-6 text-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110"
          >
            <Link href="/products" className="flex items-center gap-4">
              عرض جميع المنتجات
              <ArrowLeft className="h-8 w-8" />
            </Link>
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </section>
  );
}

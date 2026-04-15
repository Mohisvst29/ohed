"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  Filter,
  Package,
  Truck,
  Shield,
  Star,
  Eye,
  CheckCircle,
  TrendingUp,
  Plus,
  Minus,
} from "lucide-react";
import { addToCart } from "@/lib/cart";
import { useRouter } from "next/navigation";

const categories = ["الكل", "قوارير مياه", "كوبونات", "اضافات مميزه"];

export default function ProductsPageContent({ initialCategory = "الكل" }) {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [selectedCategory, products]);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const allProducts = await response.json();

      // Sort products by displayOrder, then by id for consistent ordering
      const sortedProducts = allProducts.sort((a, b) => {
        const orderA = a.displayOrder || 999;
        const orderB = b.displayOrder || 999;
        if (orderA === orderB) {
          return a.id - b.id; // Secondary sort by id
        }
        return orderA - orderB;
      });

      setProducts(sortedProducts);

      // Initialize quantities for each product
      const initialQuantities = {};
      sortedProducts.forEach((product) => {
        initialQuantities[product.id] = 1;
      });
      setQuantities(initialQuantities);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    // This will be handled by the component state
    // The filtering logic is now in the render method
  };

  const getFilteredProducts = () => {
    let filtered = products;

    if (selectedCategory !== "الكل") {
      filtered = products.filter(
        (product) => product.category === selectedCategory
      );
    }

    // Maintain the display order even after filtering
    return filtered.sort((a, b) => {
      const orderA = a.displayOrder || 999;
      const orderB = b.displayOrder || 999;
      if (orderA === orderB) {
        return a.id - b.id;
      }
      return orderA - orderB;
    });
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

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const filteredProducts = getFilteredProducts();

  if (loading) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50"
        dir="rtl"
      >
        <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
              <Package className="h-5 w-5 text-white ml-2" />
              <span className="font-semibold">منتجاتنا</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              منتجات مياه أحد
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
              اكتشف مجموعتنا الكاملة من قوارير المياه عالية الجودة والكوبونات
              المميزة في المدينة المنورة
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#E7267E] mx-auto"></div>
              <p className="mt-4 text-gray-600">جاري تحميل المنتجات...</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50"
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

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
            <Package className="h-5 w-5 text-white ml-2" />
            <span className="font-semibold">منتجاتنا</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            منتجات مياه أحد
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            اكتشف مجموعتنا الكاملة من قوارير المياه عالية الجودة والكوبونات
            المميزة في المدينة المنورة
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => handleCategoryChange(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-[#E7267E] to-pink-600 text-white shadow-lg hover:shadow-xl"
                    : "border-2 border-[#E7267E]/20 text-[#E7267E] hover:bg-[#E7267E]/10 hover:border-[#E7267E]/40"
                }`}
              >
                <Filter className="h-5 w-5 ml-2" />
                {category}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group relative"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group-hover:-translate-y-2 group-hover:scale-105">
                  {/* Product Image */}
                  <div className="relative h-64 bg-gradient-to-br from-blue-50 to-cyan-50 overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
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

                    {/* Featured Badge - only show if not best seller */}
                    {product.featured && !product.bestSeller && (
                      <div className="absolute top-3 right-3 bg-gradient-to-r from-[#E7267E] to-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                        مميز
                      </div>
                    )}

                    {/* Stock Status */}
                    {product.inStock && (
                      <div className="absolute bottom-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        متوفر
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="bg-white/90 rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                        <Eye className="h-6 w-6 text-[#E7267E]" />
                      </div>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="mb-3">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {product.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-[#E7267E] transition-colors duration-300 line-clamp-2">
                      {product.name}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 text-yellow-400 fill-current"
                        />
                      ))}
                      <span className="text-gray-500 mr-2 text-sm">(5.0)</span>
                    </div>

                    {/* Price */}
                    <div className="text-2xl font-bold bg-gradient-to-r from-[#E7267E] to-pink-600 bg-clip-text text-transparent mb-4">
                      {product.price} ريال
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <span className="text-gray-700 font-semibold text-sm">
                        الكمية:
                      </span>
                      <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => decreaseQuantity(product.id, e)}
                          className="px-3 py-1 hover:bg-gray-100 border-0"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="px-4 py-1 font-bold text-sm bg-gray-50">
                          {quantities[product.id] || 1}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => increaseQuantity(product.id, e)}
                          className="px-3 py-1 hover:bg-gray-100 border-0"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3">
                      <Button
                        onClick={(e) => handleAddToCart(product, e)}
                        disabled={!product.inStock}
                        className={`w-full py-2 text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                          product.bestSeller
                            ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                            : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
                        }`}
                      >
                        <ShoppingCart className="h-4 w-4 ml-2" />
                        أضف للسلة ({quantities[product.id] || 1})
                      </Button>

                      <Button
                        onClick={(e) => handleBuyNow(product, e)}
                        disabled={!product.inStock}
                        className={`w-full py-2 text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                          product.bestSeller
                            ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                            : "bg-gradient-to-r from-[#E7267E] to-pink-600 hover:from-[#d91a6e] hover:to-pink-700 text-white"
                        }`}
                      >
                        شراء الآن ({quantities[product.id] || 1})
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Glow Effect */}
                <div
                  className={`absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10 ${
                    product.bestSeller
                      ? "bg-gradient-to-br from-orange-500/40 to-red-500/40"
                      : "bg-gradient-to-br from-[#E7267E]/40 to-pink-500/40"
                  }`}
                ></div>
              </Link>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <Package className="h-24 w-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                لا توجد منتجات في هذه الفئة
              </h3>
              <p className="text-gray-600 mb-8">
                جرب تصفح فئة أخرى أو العودة لعرض جميع المنتجات
              </p>
              <Button
                onClick={() => handleCategoryChange("الكل")}
                className="bg-gradient-to-r from-[#E7267E] to-pink-600 hover:from-[#d91a6e] hover:to-pink-700 text-white px-8 py-3 text-lg font-semibold"
              >
                عرض جميع المنتجات
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 text-white rounded-full mb-6">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                توصيل مجاني
              </h3>
              <p className="text-gray-600">
                توصيل مجاني لجميع الطلبات داخل المدينة المنورة
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500 text-white rounded-full mb-6">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                ضمان الجودة
              </h3>
              <p className="text-gray-600">
                مياه نقية ومعبأة وفقاً لأعلى معايير الجودة والسلامة
              </p>
            </div>

            <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-[#E7267E]/10 to-pink-50 border border-[#E7267E]/20">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E7267E] text-white rounded-full mb-6">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                خدمة 24/7
              </h3>
              <p className="text-gray-600">
                خدمة عملاء متاحة على مدار الساعة لخدمتكم
              </p>
            </div>
          </div>
        </div>
      </section>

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
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  Star,
  Package,
  Truck,
  Shield,
  CheckCircle,
} from "lucide-react";
import { addToCart } from "@/lib/cart";

export default function ModernProductsGrid() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const allProducts = await response.json();

      // Filter products that should show in featured grid and sort by main displayOrder
      const featured = allProducts
        .filter((product) => product.showInFeaturedGrid)
        .sort((a, b) => {
          const orderA = a.displayOrder || 999;
          const orderB = b.displayOrder || 999;
          if (orderA === orderB) {
            return a.id - b.id; // Secondary sort by id
          }
          return orderA - orderB;
        });

      setFeaturedProducts(featured);
    } catch (error) {
      console.error("Error fetching featured products:", error);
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
    addToCart(product);
    showSuccessPopup("تم إضافة المنتج إلى السلة بنجاح!");
  };

  if (loading) {
    return (
      <section
        className="py-24 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden"
        dir="rtl"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#E7267E] mx-auto"></div>
            <p className="mt-4 text-gray-600">جاري تحميل المنتجات المميزة...</p>
          </div>
        </div>
      </section>
    );
  }

  // Don't render the section if no products are set to show in featured grid
  if (featuredProducts.length === 0) {
    return null;
  }

  return (
    <section
      className="py-24 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden"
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

      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-[#E7267E] to-pink-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-[#E7267E]/10 to-pink-100 text-[#E7267E] px-6 py-3 rounded-full text-sm font-semibold mb-6">
            <Package className="h-5 w-5 ml-2" />
            منتجاتنا المميزة
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
            قوارير المياه عالية الجودة
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            مجموعتنا المتميزة من قوارير المياه المصممة لتلبية احتياجات العائلات
            والمؤسسات في المدينة المنورة
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              {/* Product Image */}
              <div className="relative h-48 mb-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#E7267E] transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-2">
                  {product.description}
                </p>

                {/* Price */}
                <div className="text-2xl font-bold bg-gradient-to-r from-[#E7267E] to-pink-600 bg-clip-text text-transparent mb-6">
                  {product.price} ريال
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3">
                  <Button
                    onClick={(e) => handleAddToCart(product, e)}
                    className="w-full bg-gradient-to-r from-[#E7267E] to-pink-600 hover:from-[#d91a6e] hover:to-pink-700 text-white py-2 text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <ShoppingCart className="h-4 w-4 ml-2" />
                    أضف للسلة
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border border-[#E7267E]/20 text-[#E7267E] hover:bg-[#E7267E]/10 py-2 text-sm font-semibold bg-transparent"
                  >
                    <Link href={`/products/${product.id}`}>عرض التفاصيل</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="flex items-center justify-center bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl p-4 border border-emerald-100">
            <Truck className="h-6 w-6 text-emerald-600 ml-3" />
            <span className="text-emerald-800 font-semibold">
              توصيل مجاني في المدينة المنورة
            </span>
          </div>
          <div className="flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
            <Shield className="h-6 w-6 text-blue-600 ml-3" />
            <span className="text-blue-800 font-semibold">
              ضمان الجودة والنقاء
            </span>
          </div>
          <div className="flex items-center justify-center bg-gradient-to-r from-[#E7267E]/10 to-pink-50 rounded-xl p-4 border border-[#E7267E]/20">
            <Star className="h-6 w-6 text-[#E7267E] ml-3" />
            <span className="text-[#E7267E] font-semibold">
              خدمة عملاء متميزة
            </span>
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-[#E7267E] to-pink-600 hover:from-[#d91a6e] hover:to-pink-700 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Link href="/products">عرض جميع المنتجات</Link>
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

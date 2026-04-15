"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product-card";
import { getAllProducts } from "@/lib/products";

export default function ProductCarousel() {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    setProducts(getAllProducts());

    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, products.length - itemsPerView);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => Math.max(0, prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => Math.min(maxIndex, prevIndex + 1));
  };

  const visibleProducts = products.slice(
    currentIndex,
    currentIndex + itemsPerView
  );

  return (
    <section className="py-20 bg-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 text-[#006AB3] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            منتجاتنا المميزة
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            اكتشف مجموعتنا المتنوعة
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            منتجات مياه عالية الجودة مصممة لتلبية جميع احتياجاتكم
          </p>
        </div>

        <div className="relative">
          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Navigation Buttons */}
          {products.length > itemsPerView && (
            <>
              <Button
                onClick={goToPrevious}
                disabled={currentIndex === 0}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 hover:bg-blue-500 bg-blue-900  text-white rounded-full p-3"
                size="md"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>

              <Button
                onClick={goToNext}
                disabled={currentIndex >= maxIndex}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 hover:bg-blue-500 bg-blue-900  text-white rounded-full p-3"
                size="md"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </>
          )}
        </div>

        {/* Dots Indicator */}
        {products.length > itemsPerView && (
          <div className="flex justify-center mt-8 space-x-2 space-x-reverse">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-blue-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="bg-[#006AB3] hover:bg-[#006AB3] text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <a href="/products" className="flex items-center gap-2">
              عرض جميع المنتجات
              <ArrowLeft className="h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

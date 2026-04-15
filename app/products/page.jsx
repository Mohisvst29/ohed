"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ProductsPageContent from "./products-content";

const categories = ["الكل", "قوارير مياه", "كوبونات", "اضافات مميزه"];

function ProductsPageSkeleton() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50"
      dir="rtl"
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
            <div className="h-5 w-5 bg-white/20 rounded ml-2"></div>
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

      {/* Loading Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Skeleton */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-12 w-24 bg-gray-200 rounded-full animate-pulse"
              ></div>
            ))}
          </div>

          {/* Products Grid Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-lg animate-pulse"
              >
                <div className="h-48 bg-gray-200 rounded-xl mb-6"></div>
                <div className="h-6 bg-gray-200 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 rounded mb-4"></div>
                <div className="h-8 bg-gray-200 rounded mb-6"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductsPageWithParams() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "الكل";

  return <ProductsPageContent initialCategory={initialCategory} />;
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsPageSkeleton />}>
      <ProductsPageWithParams />
    </Suspense>
  );
}

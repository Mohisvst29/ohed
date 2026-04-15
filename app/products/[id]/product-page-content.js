"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { addToCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart,
  Star,
  Minus,
  Plus,
  ArrowLeft,
  Heart,
  Share2,
  CheckCircle,
} from "lucide-react";

export default function ProductPageContent({ params }) {
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      // Make sure we have a valid ID
      if (!params?.id) {
        console.log("No product ID provided");
        setLoading(false);
        setProduct(null);
        return;
      }

      try {
        console.log("Fetching product with ID:", params.id);

        // Make sure the API call is correct
        const response = await fetch(`/api/products/${params.id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        console.log("API Response status:", response.status);

        if (response.ok) {
          const productData = await response.json();
          console.log("Product data received:", productData);
          setProduct(productData);
        } else {
          const errorData = await response.text();
          console.error("Product not found:", response.status, errorData);
          setProduct(null);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params?.id]);

  const showSuccessPopup = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      showSuccessPopup("تم إضافة المنتج إلى السلة بنجاح!");
    }
  };

  const handleBuyNow = () => {
    if (product) {
      addToCart(product, quantity);
      showSuccessPopup("تم إضافة المنتج! جاري التوجه للدفع...");
      setTimeout(() => {
        router.push("/checkout");
      }, 1500);
    }
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#E7267E] mx-auto"></div>
          <p className="mt-4 text-gray-600 text-lg">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            المنتج غير موجود
          </h1>
          <p className="text-gray-600 mb-8">
            عذراً، لم نتمكن من العثور على المنتج المطلوب
          </p>
          <Button asChild className="bg-[#E7267E] hover:bg-[#d91a6e]">
            <Link href="/products" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              العودة للمنتجات
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const reviews = [
    {
      id: 1,
      name: "أحمد محمد العلي",
      rating: 5,
      comment:
        "منتج ممتاز وجودة عالية في المدينة المنورة، أنصح به بشدة. التوصيل كان سريع والخدمة ممتازة.",
      date: "منذ أسبوع",
    },
    {
      id: 2,
      name: "فاطمة السعد",
      rating: 5,
      comment:
        "مياه نقية وطعم رائع في المدينة المنورة، نستخدمها في البيت منذ سنوات ولم نجرب أفضل منها.",
      date: "منذ أسبوعين",
    },
    {
      id: 3,
      name: "خالد بن سعود",
      rating: 5,
      comment:
        "أستطيع طلب القاروره دائماً في المدينة المنورة ولم يتم رفض الطلب أبداً. مياه أحد الأفضل بلا منازع.",
      date: "منذ شهر",
    },
  ];

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 to-white"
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

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 space-x-reverse text-sm">
            <Link
              href="/"
              className="text-gray-500 hover:text-[#E7267E] transition-colors"
            >
              الرئيسية
            </Link>
            <span className="text-gray-400">/</span>
            <Link
              href="/products"
              className="text-gray-500 hover:text-[#E7267E] transition-colors"
            >
              المنتجات
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-[#E7267E] font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-12">
            {/* Product Images */}
            <div className="space-y-6">
              <div className="relative h-96 lg:h-[500px] bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl overflow-hidden group">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-contain p-8 group-hover:scale-105 transition-transform duration-500"
                />
                {product.featured && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-[#E7267E] to-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                    مميز
                  </div>
                )}
                {product.bestSeller && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    الأكثر مبيعاً
                  </div>
                )}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-500 hover:text-[#E7267E]"
                    >
                      <Heart className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-500 hover:text-[#E7267E]"
                    >
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>

                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-yellow-400 fill-current"
                      />
                    ))}
                    <span className="mr-2 text-gray-600">(3 تقييمات)</span>
                  </div>
                </div>

                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[#E7267E] to-pink-600 bg-clip-text text-transparent mb-8">
                  {product.price} ريال
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-900">
                  وصف المنتج
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-6">
                <span className="text-lg font-semibold text-gray-900">
                  الكمية:
                </span>
                <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={decreaseQuantity}
                    className="px-4 py-3 hover:bg-[#E7267E]/10 hover:text-[#E7267E]"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-6 py-3 font-bold text-lg bg-gray-50">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={increaseQuantity}
                    className="px-4 py-3 hover:bg-[#E7267E]/10 hover:text-[#E7267E]"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Button
                    onClick={handleAddToCart}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-4 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <ShoppingCart className="h-5 w-5 ml-2" />
                    أضافة للسلة
                  </Button>
                  <Button
                    onClick={handleBuyNow}
                    className="w-full bg-gradient-to-r from-[#E7267E] to-pink-600 hover:from-[#d91a6e] hover:to-pink-700 text-white py-4 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    شراء الآن
                  </Button>
                </div>

                <div className="text-center text-lg font-bold text-gray-900">
                  المجموع: {(product.price * quantity).toFixed(2)} ريال
                </div>

                {/* Stock Status */}
                <div className="flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full ml-2 animate-pulse"></div>
                  <span className="text-green-600 font-semibold text-lg">
                    {product.inStock ? "متوفر في المخزن" : "غير متوفر"}
                  </span>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-emerald-50 rounded-xl p-4 text-center border border-emerald-100">
                  <div className="text-2xl mb-2">🚚</div>
                  <div className="text-emerald-800 font-semibold text-sm">
                    توصيل مجاني
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-100">
                  <div className="text-2xl mb-2">🛡️</div>
                  <div className="text-blue-800 font-semibold text-sm">
                    ضمان الجودة
                  </div>
                </div>
                <div className="bg-[#E7267E]/10 rounded-xl p-4 text-center border border-[#E7267E]/20">
                  <div className="text-2xl mb-2">⭐</div>
                  <div className="text-[#E7267E] font-semibold text-sm">
                    خدمة 24/7
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="border-t bg-gray-50 p-8 lg:p-12">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">
              آراء العملاء
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-lg text-gray-900">
                      {review.name}
                    </h4>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <div className="flex items-center mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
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
    </div>
  );
}

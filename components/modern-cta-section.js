import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, ShoppingCart, MessageCircle, Sparkles } from "lucide-react";

export default function ModernCTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-48 -translate-y-48 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-32 translate-y-32 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-white/5 rounded-full -translate-x-16 -translate-y-16 animate-pulse delay-500"></div>
      </div>

      <div
        className="relative z-10 max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8"
        dir="rtl"
      >
        {/* Badge */}
        <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
          <Sparkles className="h-5 w-5 ml-2" />
          <span className="font-semibold">خدمة متميزة في المدينة المنورة</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
          احصل على أفضل مياه
          <span className="block bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
            في المدينة المنورة
          </span>
        </h2>

        <p className="text-2xl md:text-3xl mb-12 opacity-90 leading-relaxed max-w-4xl mx-auto">
          اطلب الآن واستمتع بالجودة والطعم المميز مع توصيل مجاني وسريع في جميع
          أنحاء المدينة المنورة
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <Button
            asChild
            size="lg"
            className="bg-white text-blue-700 hover:bg-gray-100 px-10 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 border-0"
          >
            <Link href="/products" className="flex items-center gap-3">
              <ShoppingCart className="h-6 w-6" />
              تسوق الآن
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white hover:text-blue-700 px-10 py-6 text-xl font-bold bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            <a href="tel:0570300600" className="flex items-center gap-3">
              <Phone className="h-6 w-6" />
              اتصل بنا: 0570300600
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white hover:text-blue-700 px-10 py-6 text-xl font-bold bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            <a
              href="https://wa.me/966570300600"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <MessageCircle className="h-6 w-6" />
              واتساب
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold mb-2">✅</div>
            <h4 className="text-xl font-semibold mb-2">توصيل مجاني</h4>
            <p className="text-white/80">في جميع أنحاء المدينة المنورة</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold mb-2">⚡</div>
            <h4 className="text-xl font-semibold mb-2">خدمة 24/7</h4>
            <p className="text-white/80">على مدار الساعة طوال الأسبوع</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="text-3xl font-bold mb-2">🏆</div>
            <h4 className="text-xl font-semibold mb-2">ضمان الجودة</h4>
            <p className="text-white/80">منذ 1991 في خدمتكم</p>
          </div>
        </div>
      </div>
    </section>
  );
}

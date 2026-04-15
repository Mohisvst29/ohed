import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Phone, Sparkle } from "lucide-react";

export default function ModernCTABanner() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#E7267E] via-[#E7267E] to-[#d91a6e] text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-48 -translate-y-48 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-32 translate-y-32 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16 animate-pulse delay-500"></div>
      </div>

      <div
        className="relative z-10 max-w-6xl mx-auto text-center px-4 sm:px-6 lg:px-8"
        dir="rtl"
      >
        {/* Badge */}
        <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/30">
          <Sparkle className="h-5 w-5 ml-2" />
          <span className="font-semibold">خدمة متميزة في المدينة المنورة</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
          احصل على أفضل مياه
          <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
            في المدينة المنورة
          </span>
        </h2>

        <p className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed max-w-4xl mx-auto">
          اطلب الآن واستمتع بالجودة والطعم المميز مع توصيل مجاني وسريع في جميع
          أنحاء المدينة المنورة
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <Button
            asChild
            size="lg"
            className="bg-white text-[#E7267E] hover:bg-gray-100 px-10 py-6 text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 border-0"
          >
            <Link href="/products" className="flex items-center gap-3">
              <Image
                src="/delivery.png"
                alt="Shopping Cart Icon"
                width={24}
                height={24}
                className="object-contain"
              />
              تسوق الآن
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white hover:text-[#E7267E] px-10 py-6 text-xl font-bold bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            <a href="tel:0570300600" className="flex items-center gap-3">
              <Phone className="h-6 w-6" />
              0570300600
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white hover:text-[#E7267E] px-10 py-6 text-xl font-bold bg-white/10 backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            <a
              href="https://wa.me/966570300600"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488" />
              </svg>
              واتساب
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="mb-4">
              <Image
                src="/free.png"
                alt="Free Delivery Icon"
                width={48}
                height={48}
                className="mx-auto object-contain"
              />
            </div>
            <h4 className="text-xl font-semibold mb-2">توصيل مجاني</h4>
            <p className="text-white/80">توصيل خلال ساعتين داخل المدينة</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="mb-4">
              <Image
                src="/24.png"
                alt="24/7 Service Icon"
                width={48}
                height={48}
                className="mx-auto object-contain"
              />
            </div>
            <h4 className="text-xl font-semibold mb-2">خدمة 24/7</h4>
            <p className="text-white/80">على مدار الساعة طوال الأسبوع</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <div className="mb-4">
              <Image
                src="/quality.png"
                alt="Quality Guarantee Icon"
                width={48}
                height={48}
                className="mx-auto object-contain"
              />
            </div>
            <h4 className="text-xl font-semibold mb-2">ضمان الجودة</h4>
            <p className="text-white/80">منذ 1991 في خدمتكم</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function ModernMobileAppSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-cyan-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-purple-400 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        dir="rtl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-right">
            <div className="flex items-center justify-center lg:justify-start mb-8">
              <div className="bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full text-lg font-semibold flex items-center gap-3 border border-white/20">
                <Image
                  src="/app.png"
                  alt="Smartphone Icon"
                  width={50}
                  height={50}
                  className="object-contain"
                />
                قريباً - تطبيق مياه أحد
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              اطلب{" "}
              <span className="block bg-gradient-to-br from-[#E7267E] via-[#E7267E] to-[#d91a6e] bg-clip-text text-transparent">
                بضغطة زر
              </span>
            </h2>

            <p className="text-xl text-blue-100 mb-12 leading-relaxed">
              تطبيق مياه أحد الجديد - اطلب، تتبع، واستلم مياهك النقية بكل سهولة
              من هاتفك المحمول في المدينة المنورة
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
                <Image
                  src="/fast.png"
                  alt="Fast Order Icon"
                  width={32}
                  height={32}
                  className="mx-auto mb-3 object-contain"
                />
                <h4 className="text-white font-bold text-lg mb-2">طلب سريع</h4>
                <p className="text-blue-200 text-sm">اطلب في ثوانٍ معدودة</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
                <Image
                  src="/secure-payment.png"
                  alt="Secure Payment Icon"
                  width={32}
                  height={32}
                  className="mx-auto mb-3 object-contain"
                />
                <h4 className="text-white font-bold text-lg mb-2">دفع آمن</h4>
                <p className="text-blue-200 text-sm">طرق دفع متعددة وآمنة</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
                <Image
                  src="/order.png"
                  alt="Tracking Icon"
                  width={32}
                  height={32}
                  className="mx-auto mb-3 object-contain"
                />
                <h4 className="text-white font-bold text-lg mb-2">تتبع فوري</h4>
                <p className="text-blue-200 text-sm">تتبع طلبك لحظة بلحظة</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
                <Image
                  src="/delivery.png"
                  alt="Fast Delivery Icon"
                  width={32}
                  height={32}
                  className="mx-auto mb-3 object-contain"
                />
                <h4 className="text-white font-bold text-lg mb-2">
                  توصيل سريع
                </h4>
                <p className="text-blue-200 text-sm">خدمة 24/7 في المدينة</p>
              </div>
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-white hover:bg-gray-100 text-gray-900 px-6 py-3 rounded-xl flex items-center gap-3 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Download className="h-5 w-5" />
                <div className="text-right">
                  <div className="text-xs opacity-75">حمل من</div>
                  <div className="font-bold">App Store</div>
                </div>
              </Button>
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl flex items-center gap-3 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Download className="h-5 w-5" />
                <div className="text-right">
                  <div className="text-xs opacity-75">حمل من</div>
                  <div className="font-bold">Google Play</div>
                </div>
              </Button>
            </div>
          </div>

          {/* App Mockup with Real Image */}
          <div className="relative flex justify-center">
            <div className="relative">
              <Image
                src="/mobile.png"
                alt="تطبيق مياه أحد"
                width={580}
                height={500}
                className="rounded-3xl shadow-2xl"
              />
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/20 rounded-full animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-cyan-400/30 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

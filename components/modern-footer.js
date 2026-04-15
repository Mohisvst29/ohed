import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Facebook, Instagram } from "lucide-react";

export default function ModernFooter() {
  return (
    <footer
      className="bg-white text-gray-900 relative overflow-hidden border-t border-gray-200"
      dir="rtl"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600 to-cyan-600"></div>
      </div>

      {/* Main Footer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <Image src="/logo.png" alt="مياه أحد" width={100} height={100} />
            </div>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              رائدون في صناعة المياه المعبأة منذ عام 1991، نقدم لكم أنقى المياه
              بأعلى معايير الجودة في المدينة المنورة.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-3">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-gray-900">
                    0570300600
                  </span>
                  <p className="text-gray-500 text-sm">خدمة العملاء</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <span className="text-lg text-gray-900">
                    info@ohodwater.com
                  </span>
                  <p className="text-gray-500 text-sm">البريد الإلكتروني</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              روابط سريعة
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-300 text-lg hover:translate-x-2 transform inline-block"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-300 text-lg hover:translate-x-2 transform inline-block"
                >
                  المنتجات
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-300 text-lg hover:translate-x-2 transform inline-block"
                >
                  من نحن
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-300 text-lg hover:translate-x-2 transform inline-block"
                >
                  السلة
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info & Social */}
          <div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              معلومات التواصل
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="rounded-full p-3 flex-shrink-0">
                  <Image
                    src="/order.png"
                    alt="الموقع"
                    width={30}
                    height={30}
                    className="h-8 w-8"
                  />
                </div>
                <div>
                  <p className="text-gray-900 text-lg font-semibold">العنوان</p>
                  <div className="text-gray-500 space-y-1">
                    <p>
                      العنوان 1: المنطقة الصناعية - شارع حبيب بن أسيد - المدينة
                      المنورة
                    </p>
                    <p>
                      العنوان 2: هيئة مدن الصناعية - شارع 77 - المدينة المنورة
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="rounded-full p-3 flex-shrink-0">
                  <Image
                    src="/24.png"
                    alt="ساعات العمل"
                    width={30}
                    height={30}
                    className="h-8 w-8"
                  />
                </div>
                <div>
                  <p className="text-gray-900 text-lg font-semibold">24/7</p>
                  <p className="text-gray-500">خدمة على مدار الساعة</p>
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="pt-4">
                <h4 className="text-lg font-semibold text-gray-900 mb-0">
                  تابعونا
                </h4>
                <p className="text-gray-500 mb-3">من أحد ... تبدأ الحكاية</p>

                <div className="flex space-x-4">
                  <a
                    href="https://www.facebook.com/ohodwater/"
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 transition-colors duration-300"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.instagram.com/ohodwater3/"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full p-3 transition-all duration-300"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-lg">
              © 2024 مياه أحد. جميع الحقوق محفوظة.
            </p>
            <p className="text-gray-600 text-lg mt-2 md:mt-0">
              منذ 1991 - من أحد ... تبدأ الحكاية
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

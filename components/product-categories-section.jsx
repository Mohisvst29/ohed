import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

const categories = [
  {
    name: "قوارير المياه",
    description: "قوارير مياه عالية الجودة بأحجام مختلفة",
    image: "/products1.png",
    link: "/products?category=قوارير مياه",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "الكوبونات",
    description: "دفاتر كوبونات بفئات متنوعة",
    image: "/product3.png",
    link: "/products?category=كوبونات",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "القوارير الصغيرة",
    description: "قوارير صغيرة للاستخدام الواحد",
    image: "/product6.png",
    link: "/products?category=قوارير صغيرة",
    color: "from-purple-500 to-violet-500",
  },
];

export default function ProductCategoriesSection() {
  return (
    <section
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            تسوق حسب الفئة
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            اختر من مجموعتنا المتنوعة من فئات المنتجات
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.link}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              ></div>

              {/* Content */}
              <div className="relative z-10 text-center">
                {/* Product Image */}
                <div className="mb-6">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    width={200}
                    height={200}
                    className="w-32 h-32 mx-auto object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Category Info */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors duration-300">
                  {category.description}
                </p>

                {/* Arrow */}
                <div className="flex items-center justify-center text-[#006AB3] group-hover:text-[#006AB3] transition-colors duration-300">
                  <span className="ml-2">تسوق الآن</span>
                  <ArrowLeft className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>

              {/* Decorative Element */}
              <div
                className={`absolute top-4 right-4 w-3 h-3 bg-gradient-to-br ${category.color} rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300`}
              ></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowDown } from "lucide-react";

const steps = [
  {
    iconSrc: "/water-extraction.png",
    iconAlt: "Water Extraction Icon",
    title: "استخراج المياه",
    description: "من أنقى المصادر الطبيعية في المدينة المنورة",
    step: "01",
    gradient: "from-blue-500 via-cyan-500 to-teal-500",
    position: "right",
  },
  {
    iconSrc: "/water-tech.png",
    iconAlt: "Water Filter Icon",
    title: "التنقية المتقدمة",
    description: "باستخدام أحدث تقنيات التنقية والتعقيم",
    step: "02",
    gradient: "from-blue-500 via-cyan-500 to-teal-500",
    position: "left",
  },
  {
    iconSrc: "/test.png",
    iconAlt: "Quality Test Icon",
    title: "الفحص والاختبار",
    description: "فحوصات دقيقة لضمان أعلى معايير الجودة",
    step: "03",
    gradient: "from-purple-500 via-violet-500 to-indigo-500",
    position: "right",
  },
  {
    iconSrc: "/safe.png",
    iconAlt: "Packaging Icon",
    title: "التعبئة الآمنة",
    description: "في عبوات معقمة وآمنة بيئياً",
    step: "04",
    gradient: "from-blue-500 via-violet-500 to-indigo-500",
    position: "left",
  },
  {
    iconSrc: "/delivery.png",
    iconAlt: "Delivery Icon",
    title: "التوصيل السريع",
    description: "إلى باب منزلك في المدينة المنورة",
    step: "05",
    gradient: "from-blue-500 via-blue-500 to-white",
    position: "right",
  },
  {
    iconSrc: "/client.png",
    iconAlt: "Customer Satisfaction Icon",
    title: "الرضا المضمون",
    description: "خدمة عملاء متميزة وضمان الجودة",
    step: "06",
    gradient: "from-indigo-500 via-indigo-500 to-cyan-500",
    position: "left",
  },
];

export default function RevolutionaryProcessSection() {
  return (
    <section
      className="py-32 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden"
      dir="rtl"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-8 py-4 rounded-full text-lg font-bold mb-10 shadow-lg">
            <Image
              src="/quality.png"
              alt="Quality Check Icon"
              width={24}
              height={24}
              className="ml-3 animate-bounce"
            />
            رحلة الجودة والتميز
          </div>

          <h2 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-gray-800 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-10 leading-tight">
            رحلة المياه من المصدر
            <span className="block">إلى منزلك</span>
          </h2>

          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
            نتبع أعلى معايير الجودة في كل خطوة لضمان وصول أنقى المياه إليكم في
            المدينة المنورة
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 rounded-full hidden lg:block"></div>

          {/* Steps */}
          <div className="space-y-24">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex items-center ${
                  step.position === "right"
                    ? "lg:flex-row"
                    : "lg:flex-row-reverse"
                } flex-col lg:gap-16 gap-8`}
              >
                {/* Content Card */}
                <div className="lg:w-1/2 w-full">
                  <div
                    className={`group relative bg-white rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-all duration-700 hover:-translate-y-4 border border-gray-100 overflow-hidden ${
                      step.position === "right" ? "lg:mr-8" : "lg:ml-8"
                    }`}
                  >
                    {/* Background Gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-700`}
                    ></div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center mb-8">
                        {/* Icon - Just the image, no background */}
                        <div className="w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                          <Image
                            src={step.iconSrc || "/placeholder.svg"}
                            alt={step.iconAlt}
                            width={50}
                            height={50}
                            className="object-contain"
                          />
                        </div>
                        <div
                          className={`mr-6 text-6xl font-black bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent`}
                        >
                          {step.step}
                        </div>
                      </div>

                      <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-500">
                        {step.title}
                      </h3>

                      <p className="text-xl text-gray-600 leading-relaxed group-hover:text-gray-800 transition-colors duration-500">
                        {step.description}
                      </p>
                    </div>

                    {/* Decorative Elements */}
                    <div
                      className={`absolute top-4 right-4 w-6 h-6 bg-gradient-to-br ${step.gradient} rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500`}
                    ></div>
                    <div
                      className={`absolute bottom-4 left-4 w-4 h-4 bg-gradient-to-br ${step.gradient} rounded-full opacity-10 group-hover:opacity-30 transition-opacity duration-500`}
                    ></div>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="hidden lg:block relative">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${step.gradient} rounded-full flex items-center justify-center shadow-2xl border-4 border-white z-10 relative`}
                  >
                    <span className="text-white font-bold text-lg">
                      {step.step}
                    </span>
                  </div>
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${step.gradient} rounded-full blur-lg opacity-50 animate-pulse`}
                  ></div>
                </div>

                {/* Empty Space for Layout */}
                <div className="lg:w-1/2 w-full hidden lg:block"></div>

                {/* Arrow for Mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center">
                    <ArrowDown className="h-8 w-8 text-gray-400 animate-bounce" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

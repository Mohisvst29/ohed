import Image from "next/image";
import { Shield, Award, Users, Clock, Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-50 to-white"
      dir="rtl"
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white py-24 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-48 translate-x-48 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-32 -translate-x-32 animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px:8 text-center">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8 border border-white/20">
            <Sparkles className="h-5 w-5 ml-2" />
            <span className="font-semibold">منذ 1991</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">من نحن</h1>
          <p className="text-2xl md:text-3xl max-w-4xl mx-auto leading-relaxed">
            مصنع أحد للمياه - رائدون في صناعة المياه المعبأة منذ عام 1991، نقدم
            لكم أنقى المياه بأعلى معايير الجودة في المدينة المنورة
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 px-6 py-3 rounded-full text-sm font-semibold mb-8">
                <Award className="h-5 w-5 ml-2" />
                قصتنا
              </div>
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-8">
                رحلة اكثر من 30 عاماً من التميز
              </h2>
              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <p>
                  منذ عام 1414 هـ (1991م)، نحن من الشركات الرائدة في صناعة
                  المياه المعبأة في المدينة المنورة. بدأنا رحلتنا بهدف واضح:
                  تقديم أنقى وأجود أنواع المياه لكل بيت في المدينة المنورة.
                </p>
                <p>
                  نسعى دائماً لتطوير منتجاتنا للوصول بالمستوى المطلوب لإرضاء
                  عملائنا، كما أننا دوماً حريصين على اتباع أعلى معايير الجودة
                  لسلامة وصحة عملائنا، من أجل حياة أفضل.
                </p>
                <p>
                  اليوم، نفخر بكوننا جزءاً من حياة الآلاف من العائلات في المدينة
                  المنورة، ونواصل التزامنا بتقديم منتجات عالية الجودة تلبي
                  احتياجاتكم وتفوق توقعاتكم.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/logo.png"
                  alt="مياه أحد"
                  fill
                  className="object-contain bg-gradient-to-br from-blue-50 to-cyan-50"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-br from-white via-blue-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 px-6 py-3 rounded-full text-sm font-semibold mb-8">
              <Shield className="h-5 w-5 ml-2" />
              قيمنا ومبادئنا
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-8">
              نؤمن بأن الجودة والثقة هما أساس نجاحنا
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group text-center bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">الجودة</h3>
              <p className="text-gray-600 leading-relaxed">
                نلتزم بأعلى معايير الجودة في كل مرحلة من مراحل الإنتاج
              </p>
            </div>

            <div className="group text-center bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">التميز</h3>
              <p className="text-gray-600 leading-relaxed">
                نسعى للتميز في كل ما نقدمه من منتجات وخدمات
              </p>
            </div>

            <div className="group text-center bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">
              <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                رضا العملاء
              </h3>
              <p className="text-gray-600 leading-relaxed">
                عملاؤنا هم محور اهتمامنا ونسعى لتحقيق رضاهم التام
              </p>
            </div>

            <div className="group text-center bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3">
              <div className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Clock className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                الالتزام
              </h3>
              <p className="text-gray-600 leading-relaxed">
                نلتزم بمواعيد التسليم ونقدم خدمة موثوقة على مدار الساعة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-12 rounded-3xl shadow-xl border border-blue-100">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-6">
                رؤيتنا
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                أن نكون الشركة الرائدة في صناعة المياه المعبأة في المدينة
                المنورة، ونساهم في تحسين جودة الحياة من خلال تقديم أنقى وأجود
                أنواع المياه لكل بيت في المدينة المنورة.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-12 rounded-3xl shadow-xl border border-purple-100">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                رسالتنا
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                نلتزم بتقديم منتجات مياه عالية الجودة تلبي احتياجات عملائنا
                وتفوق توقعاتهم، مع الحفاظ على أعلى معايير السلامة والجودة،
                وتقديم خدمة عملاء متميزة في المدينة المنورة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">تواصل معنا</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h4 className="text-2xl font-bold mb-4">الهاتف</h4>
              <p className="text-xl">0570300600</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h4 className="text-2xl font-bold mb-4">الشعار</h4>
              <p className="text-xl">في كل بيت، وبكل وقت</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h4 className="text-2xl font-bold mb-4">منذ</h4>
              <p className="text-xl">1991 - 1414 هـ</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

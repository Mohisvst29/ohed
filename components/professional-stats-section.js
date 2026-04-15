"use client";

import { useState, useEffect, useRef } from "react";
import { Award } from "lucide-react";
import Image from "next/image";

const stats = [
  {
    iconSrc: "/delivery.png",
    iconAlt: "Delivery Icon",
    number: 99,
    suffix: "%",
    label: "معدل التوصيل",
    description: "توصيل خلال ساعتين داخل المدينة",
    color: "from-red-500 to-pink-600",
  },
  {
    iconSrc: "/years.png",
    iconAlt: "Years Icon",
    number: 30,
    suffix: "+",
    label: "عام من التميز",
    description: "منذ عام 1991",
    color: "from-orange-500 to-amber-600",
  },
  {
    iconSrc: "/water.png",
    iconAlt: "Water Icon",
    number: 500,
    suffix: "K+",
    label: "لتر مياه نقية",
    description: "تم توصيلها شهرياً",
    color: "from-blue-500 to-indigo-600",
  },
  {
    iconSrc: "/client.png",
    iconAlt: "Customer Icon",
    number: 25,
    suffix: "K+",
    label: "عميل راضٍ",
    description: "في المدينة المنورة",
    color: "from-emerald-500 to-teal-600",
  },
];

function CountUp({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref} className="font-black text-4xl md:text-5xl text-white">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ProfessionalStatsSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        dir="rtl"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-xl rounded-full px-6 py-3 mb-6 border border-white/20">
            <Award className="h-5 w-5 text-yellow-400 ml-2" />
            <span className="text-white font-semibold">
              إنجازاتنا في المدينة المنورة
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            أرقام تتحدث
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              عن نفسها
            </span>
          </h2>

          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            إنجازاتنا خلال رحلة اكثر من 30 عاماً من التميز والريادة في صناعة
            المياه المعبأة في المدينة المنورة
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="group relative">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-105">
                {/* Icon - Just the image, no background */}
                <div className="w-14 h-14 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={stat.iconSrc || "/placeholder.svg"}
                    alt={stat.iconAlt}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>

                {/* Number */}
                <div className="mb-3">
                  <CountUp end={stat.number} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-blue-200 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

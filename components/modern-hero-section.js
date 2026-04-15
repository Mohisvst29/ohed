"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, Star, Play } from "lucide-react";
import { useState } from "react";

export default function ModernHeroSection() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          onLoadedData={() => setIsVideoLoaded(true)}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-20 right-20 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 left-32 w-48 h-48 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-400/20 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        dir="rtl"
      >
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20">
              <Star className="h-5 w-5 text-yellow-400 ml-2" />
              <span className="text-white font-medium text-lg">
                منذ 1991 - رائدون في المدينة المنورة
              </span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              مياه أحد
            </span>
            <span className="block text-3xl md:text-5xl text-white/90 font-light mt-4">
              من أحد ... تبدأ الحكاية{" "}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-3xl text-white/80 mb-12 leading-relaxed max-w-3xl mx-auto">
            أنقى المياه من المدينة المنورة، نقدمها لكم بأعلى معايير الجودة
            والنقاء
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-10 py-6 text-xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 border-0"
            >
              <Link href="/products" className="flex items-center gap-3">
                <Play className="h-6 w-6" />
                اطلب الآن
                <ArrowLeft className="h-6 w-6" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white/30 text-white hover:bg-white hover:text-gray-900 px-10 py-6 text-xl font-semibold bg-white/10 backdrop-blur-md transition-all duration-300 hover:scale-105"
            >
              <a href="tel:0570300600" className="flex items-center gap-3">
                <Phone className="h-6 w-6" />
                0570300600
              </a>
            </Button>
          </div>

          {/* Features */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-lg">توصيل خلال ساعتين داخل المدينة</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-lg">جودة مضمونة</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
              <span className="text-lg">خدمة 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}

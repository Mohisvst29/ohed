"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    name: "أحمد محمد العلي",
    location: "المدينة المنورة",
    rating: 5,
    comment:
      "مياه أحد هي الأفضل في المدينة المنورة! جودة عالية وطعم رائع، التوصيل سريع والخدمة ممتازة.",
  },
  {
    id: 2,
    name: "فاطمة السعد",
    location: "المدينة المنورة",
    rating: 5,
    comment:
      "منتج ممتاز وجودة عالية في المدينة المنورة. المياه نقية جداً والأسعار معقولة.",
  },
  {
    id: 3,
    name: "خالد بن سعود",
    location: "المدينة المنورة",
    rating: 5,
    comment:
      "أستطيع طلب القاروره دائماً في المدينة المنورة. مياه أحد الأفضل بلا منازع.",
  },
  {
    id: 4,
    name: "نورا الحربي",
    location: "المدينة المنورة",
    rating: 5,
    comment:
      "مياه نظيفة وآمنة لجميع أفراد العائلة في المدينة المنورة. التوصيل دائماً في الوقت المحدد.",
  },
  {
    id: 5,
    name: "محمد الشهري",
    location: "المدينة المنورة",
    rating: 5,
    comment:
      "خدمة رائعة وجودة لا تضاهى في المدينة المنورة. نستخدم مياه أحد في مكتبنا منذ سنوات.",
  },
];

export default function CompactTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      className="py-16 bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden"
      dir="rtl"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 px-6 py-3 rounded-full text-sm font-semibold mb-6">
            <Star className="h-5 w-5 ml-2" />
            آراء عملائنا
          </div>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            ما يقوله عملاؤنا الكرام
          </h2>
          <p className="text-lg text-gray-600">
            تجارب حقيقية من عملائنا في المدينة المنورة
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="relative">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
            {/* Quote Icon */}
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full p-3">
                <Quote className="h-6 w-6 text-white" />
              </div>
            </div>

            {/* Stars */}
            <div className="flex justify-center mb-6">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 text-yellow-400 fill-current mx-1"
                />
              ))}
            </div>

            {/* Comment */}
            <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6 text-center italic">
              {currentTestimonial.comment}
            </blockquote>

            {/* Author */}
            <div className="text-center">
              <h4 className="font-bold text-lg text-gray-900">
                {currentTestimonial.name}
              </h4>
              <p className="text-gray-600">{currentTestimonial.location}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <Button
              onClick={goToPrevious}
              className="bg-white/90 hover:bg-white text-gray-600 hover:text-blue-600 rounded-full p-3 shadow-lg border border-gray-200"
              size="sm"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>

            {/* Dots */}
            <div className="flex space-x-2 space-x-reverse">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500 w-8"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={goToNext}
              className="bg-white/90 hover:bg-white text-gray-600 hover:text-blue-600 rounded-full p-3 shadow-lg border border-gray-200"
              size="sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

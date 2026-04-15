"use client";

import { X, Percent, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export default function SaleBanner() {
  // نجعل isVisible false دائمًا لتعطيل العرض
  const [isVisible, setIsVisible] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set countdown to 7 days from now
    const countdownDate = new Date().getTime() + 7 * 24 * 60 * 60 * 1000;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // لن يظهر أبدًا
  if (!isVisible) return null;

  return (
    <div className="bg-[#E7267E] text-white px-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-white rounded-full translate-x-12 translate-y-12"></div>
      </div>

      <div
        className="relative z-10 max-w-7xl mx-auto flex items-center justify-between py-3"
        dir="rtl"
      >
        <div className="flex items-center gap-4">
          <div className="bg-white/20 rounded-full p-2">
            <Percent className="h-5 w-5" />
          </div>
          <div>
            <span className="font-bold text-lg">عرض خاص! </span>
            <span className="text-pink-100">
              خصم 10% على طلبات المتجر الإلكتروني - توصيل مجاني في المدينة
              المنورة
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 bg-white/20 rounded-full px-4 py-2">
            <Clock className="h-4 w-4" />
            <span className="text-sm font-semibold">لفترة محدودة:</span>
            <div className="flex gap-2 text-xs">
              <span className="bg-white/30 px-2 py-1 rounded">
                {timeLeft.days}ايام
              </span>
              <span className="bg-white/30 px-2 py-1 rounded">
                {timeLeft.hours}س
              </span>
              <span className="bg-white/30 px-2 py-1 rounded">
                {timeLeft.minutes}ق
              </span>
              <span className="bg-white/30 px-2 py-1 rounded">
                {timeLeft.seconds}ث
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors duration-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";

export default function ModernContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prepare WhatsApp message
    let message = `🌊 *استفسار جديد من موقع مياه أحد*\n\n`;
    message += `👤 *بيانات العميل:*\n`;
    message += `الاسم: ${formData.name}\n`;
    message += `الهاتف: ${formData.phone}\n`;
    message += `البريد الإلكتروني: ${formData.email}\n\n`;
    message += `💬 *الرسالة:*\n${formData.message}\n\n`;
    message += `شكراً لتواصلكم معنا! 💧`;

    // Send to WhatsApp
    const whatsappNumber = "966570300600";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    alert("تم إرسال رسالتكم بنجاح! سيتم التواصل معكم قريباً.");
  };

  return (
    <section
      className="py-24 bg-gradient-to-br from-white via-blue-50/30 to-white relative overflow-hidden"
      dir="rtl"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 px-6 py-3 rounded-full text-sm font-semibold mb-8">
            <MessageCircle className="h-5 w-5 ml-2" />
            تواصل معنا
          </div>
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-8">
            نحن هنا لخدمتكم
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            تواصلوا معنا في أي وقت، فريقنا جاهز لخدمتكم على مدار الساعة في
            المدينة المنورة
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              أرسل لنا رسالة
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label
                  htmlFor="name"
                  className="text-lg font-semibold text-gray-700"
                >
                  الاسم الكامل *
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="mt-2 border-2 border-gray-200 focus:border-blue-500 rounded-xl p-4 text-lg"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div>
                <Label
                  htmlFor="phone"
                  className="text-lg font-semibold text-gray-700"
                >
                  رقم الهاتف *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="mt-2 border-2 border-gray-200 focus:border-blue-500 rounded-xl p-4 text-lg"
                  placeholder="05xxxxxxxx"
                />
              </div>

              <div>
                <Label
                  htmlFor="email"
                  className="text-lg font-semibold text-gray-700"
                >
                  البريد الإلكتروني *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="mt-2 border-2 border-gray-200 focus:border-blue-500 rounded-xl p-4 text-lg"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <Label
                  htmlFor="message"
                  className="text-lg font-semibold text-gray-700"
                >
                  الرسالة *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="mt-2 border-2 border-gray-200 focus:border-blue-500 rounded-xl p-4 text-lg"
                  rows={5}
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-4 text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Send className="h-6 w-6 ml-2" />
                إرسال الرسالة
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-xl border border-blue-100">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-4">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <div className="mr-4">
                  <h4 className="text-2xl font-bold text-gray-900">اتصل بنا</h4>
                  <p className="text-gray-600">متاحون على مدار الساعة</p>
                </div>
              </div>
              <p className="text-3xl font-bold text-blue-600">0570300600</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 shadow-xl border border-purple-100">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-4">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                <div className="mr-4">
                  <h4 className="text-2xl font-bold text-gray-900">راسلنا</h4>
                  <p className="text-gray-600">نرد خلال 24 ساعة</p>
                </div>
              </div>
              <p className="text-xl font-semibold text-purple-600">
                info@ohodwater.com
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-3xl p-8 shadow-xl border border-emerald-100">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-emerald-500 to-green-500 rounded-full p-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <div className="mr-4">
                  <h4 className="text-2xl font-bold text-gray-900">موقعنا</h4>
                  <p className="text-gray-600">نخدم جميع أنحاء المدينة</p>
                </div>
              </div>
              <p className="text-xl font-semibold text-emerald-600">
                المدينة المنورة، المملكة العربية السعودية
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

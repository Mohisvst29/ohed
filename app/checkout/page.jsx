"use client";

import { useState, useEffect } from "react";
import { getCart, getCartTotal, clearCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "",
    notes: "",
  });

  useEffect(() => {
    setCartItems(getCart());
    setTotal(getCartTotal());
    setLoading(false);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate required fields
    if (
      !formData.name ||
      !formData.phone ||
      !formData.city ||
      !formData.address ||
      !formData.paymentMethod
    ) {
      alert(
        "يرجى ملء جميع الحقول المطلوبة (الاسم، الهاتف، المدينة، العنوان، وسيلة الدفع)"
      );
      return;
    }

    // Validate city
    if (formData.city !== "المدينة المنورة") {
      alert("نعتذر، نحن نخدم المدينة المنورة فقط حالياً");
      return;
    }

    // Validate payment method
    if (formData.paymentMethod !== "الدفع عند الاستلام") {
      alert("نعتذر، نحن نقبل الدفع عند الاستلام فقط حالياً");
      return;
    }

    // Prepare WhatsApp message
    let message = `🛒 *طلب جديد من مياه أحد*\n\n`;
    message += `👤 *بيانات العميل:*\n`;
    message += `الاسم: ${formData.name}\n`;
    message += `الهاتف: ${formData.phone}\n`;

    if (formData.email && formData.email.trim() !== "") {
      message += `البريد الإلكتروني: ${formData.email}\n`;
    }

    message += `العنوان: ${formData.address}\n`;
    message += `المدينة: ${formData.city}\n`;
    message += `وسيلة الدفع: ${formData.paymentMethod}\n`;

    if (formData.notes && formData.notes.trim() !== "") {
      message += `ملاحظات: ${formData.notes}\n`;
    }

    message += `\n📦 *تفاصيل الطلب:*\n`;

    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `   الكمية: ${item.quantity}\n`;
      message += `   السعر: ${item.price} ريال\n`;
      message += `   المجموع: ${(item.price * item.quantity).toFixed(
        2
      )} ريال\n\n`;
    });

    message += `💰 *المجموع الكلي: ${total.toFixed(2)} ريال*\n\n`;
    message += `شكراً لاختياركم مياه أحد! 💧`;

    // Send to WhatsApp
    const whatsappNumber = "966570300600";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    // Clear cart and redirect
    clearCart();
    window.open(whatsappUrl, "_blank");

    // Show success message
    alert("تم إرسال طلبكم بنجاح! سيتم التواصل معكم قريباً.");

    // Redirect to home page
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div
        className="min-h-screen bg-gray-50 flex items-center justify-center"
        dir="rtl"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#E7267E] mx-auto"></div>
          <p className="mt-4 text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div
        className="min-h-screen bg-gray-50 flex items-center justify-center"
        dir="rtl"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">السلة فارغة</h1>
          <p className="text-gray-600 mb-8">لا يمكن إتمام الطلب بسلة فارغة</p>
          <Button
            asChild
            className="bg-[#E7267E] hover:bg-[#d91a6e] text-white"
          >
            <a href="/products">العودة للتسوق</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">إتمام الطلب</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              بيانات التوصيل
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name - Required */}
              <div>
                <Label htmlFor="name">الاسم الكامل *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="mt-1 border border-black"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              {/* Phone - Required */}
              <div>
                <Label htmlFor="phone">رقم الهاتف *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="mt-1 border border-black"
                  placeholder="05xxxxxxxx"
                />
              </div>

              {/* Email - Optional */}
              <div>
                <Label htmlFor="email">البريد الإلكتروني (اختياري)</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="mt-1 border border-black"
                  placeholder="example@email.com"
                />
                <p className="text-sm text-gray-500 mt-1">هذا الحقل اختياري</p>
              </div>

              {/* City - Required */}
              <div>
                <Label htmlFor="city">المدينة *</Label>
                <select
                  id="city"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                  className="mt-1 flex h-10 w-full items-center justify-between rounded-md border border-black bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <option value="">اختر المدينة</option>
                  <option value="المدينة المنورة">المدينة المنورة</option>
                </select>
                <p className="text-sm text-gray-500 mt-1">
                  نحن نخدم المدينة المنورة فقط حالياً
                </p>
              </div>

              {/* Payment Method - Required */}
              <div>
                <Label htmlFor="paymentMethod">وسائل الدفع *</Label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  required
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  className="mt-1 flex h-10 w-full items-center justify-between rounded-md border border-black bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <option value="">اختر وسيلة الدفع</option>
                  <option value="الدفع عند الاستلام">الدفع عند الاستلام</option>
                </select>
                <p className="text-sm text-gray-500 mt-1">
                  نقبل الدفع عند الاستلام فقط
                </p>
              </div>

              {/* Address - Required */}
              <div>
                <Label htmlFor="address">العنوان التفصيلي *</Label>
                <Textarea
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  className="mt-1 border border-black"
                  rows={3}
                  placeholder="الحي، الشارع، رقم المبنى، أي تفاصيل إضافية..."
                />
              </div>

              {/* Notes - Optional */}
              <div>
                <Label htmlFor="notes">ملاحظات إضافية (اختياري)</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="mt-1 border border-black"
                  rows={3}
                  placeholder="أي ملاحظات خاصة بالطلب أو التوصيل..."
                />
                <p className="text-sm text-gray-500 mt-1">هذا الحقل اختياري</p>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#E7267E] hover:bg-[#d91a6e] text-white py-3 text-lg mt-6"
              >
                إرسال الطلب عبر واتساب
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">ملخص الطلب</h2>

            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center py-2 border-b"
                >
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm">
                      {item.name}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      الكمية: {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium">
                    {(item.price * item.quantity).toFixed(2)} ريال
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">المجموع الفرعي:</span>
                <span className="font-medium">{total.toFixed(2)} ريال</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">الشحن:</span>
                <span className="font-medium text-green-600">مجاني</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between">
                  <span className="text-lg font-bold">المجموع الكلي:</span>
                  <span className="text-lg font-bold text-[#E7267E]">
                    {total.toFixed(2)} ريال
                  </span>
                </div>
              </div>
            </div>

            {/* Order Information */}
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h3 className="font-semibold text-blue-800 mb-2">
                معلومات التوصيل
              </h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• التوصيل مجاني في المدينة المنورة</li>
                <li>• مدة التوصيل: خلال ساعتين</li>
                <li>• الدفع عند الاستلام فقط</li>
                <li>• خدمة عملاء: 0570300600</li>
              </ul>
            </div>

            {/* Payment Information */}
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-700 mb-2">
                وسائل الدفع المتاحة
              </h3>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-700">
                  الدفع عند الاستلام
                </span>
              </div>
              <p className="text-xs text-green-600 mt-2">
                الدفع عند الاستلام فقط
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

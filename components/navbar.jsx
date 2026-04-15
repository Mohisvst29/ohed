"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Menu, X, ChevronDown } from "lucide-react";
import { getCartItemCount } from "@/lib/cart";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);
  useEffect(() => {
    setCartCount(getCartItemCount());

    const handleCartUpdate = () => {
      setCartCount(getCartItemCount());
    };

    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsProductsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsProductsOpen(false);
    }, 150);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-21">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <Image src="/logo.png" alt="مياه أحد" width={80} height={80} />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-16">
            <Link
              href="/"
              className="text-black hover:text-[#006AB3] font-medium text-2xl transition-colors duration-200 relative group"
            >
              الرئيسية
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#006AB3] group-hover:w-full transition-all duration-300"></span>
            </Link>

            <div className="relative group" ref={dropdownRef}>
              <Link
                href="/products"
                className="text-black hover:text-[#006AB3] font-medium text-2xl flex items-center transition-colors duration-200"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                المنتجات
                <ChevronDown className="mr-2 h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
              </Link>

              {isProductsOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl py-2 z-50 border border-gray-100"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/products?category=قوارير مياه"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#006AB3] transition-colors duration-200"
                  >
                    قوارير المياه
                  </Link>
                  <Link
                    href="/products?category=كوبونات"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#006AB3] transition-colors duration-200"
                  >
                    الكوبونات
                  </Link>
                  <Link
                    href="/products?category=اضافات مميزه"
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#006AB3] transition-colors duration-200"
                  >
                    الإضافات المميزة
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="text-black hover:text-[#006AB3] font-medium text-2xl transition-colors duration-200 relative group"
            >
              من نحن
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#006AB3] group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Cart Icon */}
          <Link
            href="/cart"
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <ShoppingCart className="h-6 w-6 text-black hover:text-[#006AB3] transition-colors duration-200" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 bg-white hover:bg-gray-100 rounded-full transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
              <Link
                href="/"
                className="block px-3 py-2 text-gray-700 hover:text-[#006AB3] hover:bg-blue-50 rounded-lg transition-colors duration-200"
              >
                الرئيسية
              </Link>
              <Link
                href="/products"
                className="block px-3 py-2 text-gray-700 hover:text-[#006AB3] hover:bg-blue-50 rounded-lg transition-colors duration-200"
              >
                المنتجات
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-gray-700 hover:text-[#006AB3] hover:bg-blue-50 rounded-lg transition-colors duration-200"
              >
                من نحن
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

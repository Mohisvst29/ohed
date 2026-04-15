"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { addToCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";

export default function ProductCard({ product }) {
  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
      dir="rtl"
    >
      <Link href={`/products/${product.id}`}>
        <div className="relative h-48 w-full">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            unoptimized
            className="object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            {product.price} ريال
          </span>

          <Button
            onClick={handleAddToCart}
            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            أضف للسلة
          </Button>
        </div>
      </div>
    </div>
  );
}

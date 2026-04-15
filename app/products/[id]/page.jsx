import { Suspense } from "react";
import ProductPageContent from "./product-page-content";

export default async function ProductPage({ params }) {
  // Await the params to handle the new Next.js 15 async params
  const resolvedParams = await params;

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#E7267E] mx-auto"></div>
            <p className="mt-4 text-gray-600 text-lg">جاري التحميل...</p>
          </div>
        </div>
      }
    >
      <ProductPageContent params={resolvedParams} />
    </Suspense>
  );
}

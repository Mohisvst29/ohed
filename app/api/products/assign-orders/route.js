import { NextResponse } from "next/server";
import { assignDisplayOrdersToExistingProducts } from "@/lib/products";

export async function POST() {
  try {
    const count = await assignDisplayOrdersToExistingProducts();
    return NextResponse.json({
      success: true,
      message: `تم تعيين أرقام لـ ${count} منتج`,
      count,
    });
  } catch (error) {
    console.error("Error assigning display orders:", error);
    return NextResponse.json(
      { error: "Failed to assign display orders" },
      { status: 500 }
    );
  }
}

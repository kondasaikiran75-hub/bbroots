import { products } from "@/data/products";
import { NextResponse } from "next/server";

export async function GET() {
  console.log("Fetching products...");
  try {
    // Check if products are available
    if (!products || products.length === 0) {
      return NextResponse.json(
        {
          statusCode: 200,
          success: false,
          message: "No products found",
          data: [],
        },
        { status: 200 }
      );
    }

    // Success response
    return NextResponse.json(
      {
        statusCode: 200,
        success: true,
        message: "Products fetched successfully",
        data: products,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching products:", error);

    // Failure response
    return NextResponse.json(
      {
        statusCode: 500,
        success: false,
        message: "Internal server error",
        data: [],
      },
      { status: 500 }
    );
  }
}
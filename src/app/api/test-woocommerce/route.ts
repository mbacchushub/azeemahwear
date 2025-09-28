import { NextRequest, NextResponse } from 'next/server';
import api from '../../../../lib/woocommerce';

export async function GET(request: NextRequest) {
  try {
    // Test basic API connection
    const response = await api.get("/products", { 
      params: {
        per_page: 5,
        status: 'publish'
      }
    });
    
    return NextResponse.json({
      success: true,
      message: 'WooCommerce API connection successful!',
      productCount: response.data.length,
      products: response.data.map((product: any) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        status: product.status
      }))
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
      message: 'WooCommerce API connection failed',
      details: error.response?.data || 'No additional details'
    }, { status: 500 });
  }
}

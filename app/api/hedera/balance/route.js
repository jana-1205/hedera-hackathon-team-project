export const dynamic = "force-dynamic";
export const revalidate = 0;
import { NextResponse } from 'next/server';
import { hederaService } from '@/lib/hedera';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get('accountId'); // Optional: specific account ID
    
    // Use your existing hederaService to get the balance
    const balanceData = await hederaService.getDetailedBalance(accountId);
    
    return NextResponse.json(balanceData);
    
  } catch (error) {
    console.error('Balance API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch balance',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

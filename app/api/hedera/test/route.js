export const dynamic = "force-dynamic";
export const revalidate = 0;
import { NextResponse } from 'next/server';
import { hederaService } from '@/lib/hedera';

export async function GET() {
  try {
    // Test if credentials are loaded
    const operatorId = process.env.HEDERA_OPERATOR_ID;
    const operatorKey = process.env.HEDERA_OPERATOR_KEY;
    const network = process.env.HEDERA_NETWORK;

    if (!operatorId || !operatorKey) {
      return NextResponse.json({
        success: false,
        error: 'Missing credentials',
        operatorId: !!operatorId,
        operatorKey: !!operatorKey,
        network: network
      });
    }

    // Test connection by getting balance
    const balance = await hederaService.getAccountBalance(operatorId);
    
    return NextResponse.json({
      success: true,
      credentials: {
        operatorId: operatorId,
        operatorKeyLength: operatorKey.length,
        network: network
      },
      balance: balance,
      isMock: balance.includes('mock') || parseFloat(balance) > 900 // Mock balances are usually high
    });
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message,
      credentials: {
        operatorId: process.env.HEDERA_OPERATOR_ID,
        operatorKey: !!process.env.HEDERA_OPERATOR_KEY,
        network: process.env.HEDERA_NETWORK
      }
    });
  }
}

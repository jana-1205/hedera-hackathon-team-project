export const dynamic = "force-dynamic";
export const revalidate = 0;
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get('accountId');
    
    // Mock transactions data - replace with real Hedera Mirror Node API calls
    const transactions = [
      {
        id: '1',
        type: 'DONATION',
        amount: '50',
        token: 'HBAR',
        timestamp: new Date().toISOString(),
        status: 'COMPLETED'
      },
      {
        id: '2', 
        type: 'TOKEN_MINT',
        amount: '100',
        token: 'IMPACT',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        status: 'COMPLETED'
      },
      {
        id: '3',
        type: 'DONATION', 
        amount: '25',
        token: 'HBAR',
        timestamp: new Date(Date.now() - 172800000).toISOString(),
        status: 'COMPLETED'
      }
    ];
    
    return NextResponse.json({
      success: true,
      transactions: transactions
    });
    
  } catch (error) {
    console.error('Transactions error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

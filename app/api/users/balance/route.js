export const dynamic = "force-dynamic";
export const revalidate = 0;
import { NextResponse } from 'next/server';
import { hederaService } from '@/lib/hedera';
import { getServerSession } from 'next-auth';

// In production, get user from database
const users = new Map();

export async function GET(request) {
  try {
    // In production, use: const session = await getServerSession(authOptions);
    // For now, we'll get accountId from query params
    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get('accountId');

    if (!accountId) {
      return NextResponse.json(
        { success: false, error: 'Account ID is required' },
        { status: 400 }
      );
    }

    const balanceData = await hederaService.getDetailedBalance(accountId);
    
    return NextResponse.json(balanceData);

  } catch (error) {
    console.error('Balance error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

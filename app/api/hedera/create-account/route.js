export const dynamic = "force-dynamic";
export const revalidate = 0;
import { NextResponse } from 'next/server';
import { hederaService } from '@/lib/hedera';

export async function POST(request) {
  try {
    const { userId, email } = await request.json();

    // In production, you would:
    // 1. Create a new Hedera account for the user
    // 2. Store the account ID in your database
    // 3. Associate it with the user's profile

    // For now, we'll return a mock response
    const userAccount = await hederaService.createUserAccount();
    
    return NextResponse.json({
      success: true,
      accountId: userAccount.accountId,
      message: 'User account created successfully'
    });
    
  } catch (error) {
    console.error('Create account error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

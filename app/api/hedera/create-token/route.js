export const dynamic = "force-dynamic";
export const revalidate = 0;
import { NextResponse } from 'next/server';
import { hederaService } from '@/lib/hedera';

export async function POST(request) {
  try {
    const { accountId, metadata } = await request.json();

    const tokenId = await hederaService.createNFTforUser(accountId, metadata);
    
    return NextResponse.json({
      success: true,
      tokenId: tokenId,
      message: 'Impact token created successfully'
    });
    
  } catch (error) {
    console.error('Create token error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

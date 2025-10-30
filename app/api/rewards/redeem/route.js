export const dynamic = "force-dynamic";
export const revalidate = 0;
/// app/api/rewards/redeem/route.js
import { getServerSession } from "next-auth/next"
import { authOptions } from '@/lib/auth-options';

export async function POST(request) {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
    })
  }

  try {
    const { rewardId, cost } = await request.json();
    
    // Mock transaction ID - in production, this would be a real Hedera transaction
    const transactionId = `0.0.${Math.floor(1000000 + Math.random() * 9000000)}`;
    
    return new Response(JSON.stringify({
      success: true,
      transactionId: transactionId,
      rewardId: rewardId,
      cost: cost,
      message: "Reward redeemed successfully"
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  } catch (error) {
    console.error('Redeem reward error:', error);
    
    return new Response(JSON.stringify({ 
      success: false,
      error: "Failed to redeem reward" 
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }
}

export const dynamic = "force-dynamic";
export const revalidate = 0;
//app/api/redeem/route.js
import { getServerSession } from "next-auth"

export async function POST(request) {
  const session = await getServerSession(request)
  
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  }

  const { rewardId, rewardCost, rewardTitle, userAccountId } = await request.json()

  // Verify the user owns this account ID
  const userData = await fetchUserFromDatabase(session.user.id)
  if (userData.hederaAccountId !== userAccountId) {
    return new Response(JSON.stringify({ error: "Invalid account" }), { status: 400 })
  }

  // Process Hedera transaction here
  try {
    const transactionResult = await processHederaTransaction(userAccountId, rewardCost)
    
    if (transactionResult.success) {
      // Update user balance in database
      await updateUserBalance(session.user.id, -rewardCost)
      
      return new Response(JSON.stringify({
        success: true,
        transactionId: transactionResult.transactionId,
        newBalance: transactionResult.newBalance
      }))
    } else {
      return new Response(JSON.stringify({ 
        success: false, 
        message: transactionResult.error 
      }), { status: 400 })
    }
  } catch (error) {
    return new Response(JSON.stringify({ 
      success: false, 
      message: error.message 
    }), { status: 500 })
  }
}

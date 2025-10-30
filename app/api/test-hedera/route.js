export const dynamic = "force-dynamic";
export const revalidate = 0;
// app/api/test-hedera/route.js
import { Client, AccountId, PrivateKey, AccountBalanceQuery } from "@hashgraph/sdk";

export async function GET() {
  try {
    const client = Client.forTestnet();
    const operatorId = AccountId.fromString(process.env.HEDERA_OPERATOR_ID);
    const operatorKey = PrivateKey.fromString(process.env.HEDERA_OPERATOR_KEY);
    
    client.setOperator(operatorId, operatorKey);
    
    // Test balance query
    const balance = await new AccountBalanceQuery()
      .setAccountId(operatorId)
      .execute(client);
    
    return Response.json({ 
      success: true, 
      balance: balance.hbars.toString(),
      accountId: operatorId.toString() 
    });
  } catch (error) {
    return Response.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}

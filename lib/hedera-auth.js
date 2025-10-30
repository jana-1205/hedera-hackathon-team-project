// lib/hedera-auth.js
import { Client, AccountId, PrivateKey, AccountCreateTransaction, Hbar } from "@hashgraph/sdk";

const getHederaClient = () => {
  const operatorId = AccountId.fromString(process.env.HEDERA_OPERATOR_ID);
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_OPERATOR_KEY);
  
  const client = Client.forTestnet();
  client.setOperator(operatorId, operatorKey);
  client.setDefaultMaxTransactionFee(new Hbar(100));
  
  return client;
}

export async function createHederaAccount(userId, email) {
  const client = getHederaClient();
  const operatorKey = PrivateKey.fromString(process.env.HEDERA_OPERATOR_KEY);
  
  try {
    // Generate new key pair for user
    const newUserPrivateKey = PrivateKey.generateECDSA();
    const newUserPublicKey = newUserPrivateKey.publicKey;
    
    // Create account transaction
    const transaction = await new AccountCreateTransaction()
      .setKey(newUserPublicKey)
      .setInitialBalance(Hbar.fromTinybars(1000))
      .setAccountMemo(`GitHub User: ${userId}`)
      .freezeWith(client);
    
    // Sign with operator key
    const signTx = await transaction.sign(operatorKey);
    const txResponse = await signTx.execute(client);
    
    // Get receipt
    const receipt = await txResponse.getReceipt(client);
    const newAccountId = receipt.accountId;
    
    console.log(`Created Hedera account for user ${userId}: ${newAccountId}`);
    
    return {
      accountId: newAccountId.toString(),
      privateKey: newUserPrivateKey.toString(),
      publicKey: newUserPublicKey.toString()
    };
    
  } catch (error) {
    console.error('Error creating Hedera account:', error);
    throw error;
  }
}
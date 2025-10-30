import { 
  Client, 
  AccountCreateTransaction,  
  PrivateKey, 
  AccountBalanceQuery, 
  Hbar,
  TokenCreateTransaction,
  TokenAssociateTransaction,
  TransferTransaction
} from "@hashgraph/sdk";
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

class HederaService {
  constructor() {
    this.client = this.initClient();
    this.giveTokenId = process.env.GIVE_TOKEN_ID;
  }

  initClient() {
    const operatorId = process.env.HEDERA_OPERATOR_ID;
    const operatorKey = process.env.HEDERA_OPERATOR_KEY;
    const network = process.env.HEDERA_NETWORK || 'testnet';

    if (!operatorId || !operatorKey) {
      console.warn('⚠️  Hedera credentials not set - using simulated mode');
      return null;
    }

    let client;
    if (network === 'testnet') {
      client = Client.forTestnet();
    } else if (network === 'mainnet') {
      client = Client.forMainnet();
    } else {
      throw new Error('Invalid network specified');
    }

    client.setOperator(operatorId, PrivateKey.fromString(operatorKey));
    console.log('✅ Hedera client initialized for', network);
    return client;
  }

  async createUserAccount(userId) {
    if (!this.client) {
      console.log('📱 Using simulated Hedera account');
      return {
        accountId: `0.0.${Math.floor(1000000 + Math.random() * 9000000)}`,
        privateKey: 'simulated-private-key',
        publicKey: 'simulated-public-key'
      };
    }

    try {
      const privateKey = await PrivateKey.generate();
      const publicKey = privateKey.publicKey;

      const transaction = new AccountCreateTransaction()
        .setKey(publicKey)
        .setInitialBalance(new Hbar(5));

      const txResponse = await transaction.execute(this.client);
      const receipt = await txResponse.getReceipt(this.client);
      const accountId = receipt.accountId.toString();

      console.log(`✅ Created REAL Hedera account ${accountId} for user ${userId}`);
      return {
        accountId,
        privateKey: privateKey.toString(),
        publicKey: publicKey.toString()
      };
    } catch (error) {
      console.error('❌ Error creating Hedera account:', error);
      throw new Error('Failed to create Hedera account');
    }
  }

  async getAccountBalance(accountId) {
    if (!this.client) {
      console.log('📱 Using simulated balance for', accountId);
      return { hbars: "5.0", tokens: "0" };
    }

    if (!accountId || accountId === '0.0.0') {
      console.log('❌ Invalid account ID:', accountId);
      return { hbars: "0", tokens: "0" };
    }

    try {
      console.log('🔍 Fetching balance for account:', accountId);
      const query = new AccountBalanceQuery().setAccountId(accountId);
      const balance = await query.execute(this.client);
      console.log('✅ Balance fetched successfully:', balance.hbars.toString());
      return {
        hbars: balance.hbars.toString(),
        tokens: balance.tokens.toString()
      };
    } catch (error) {
      console.error('❌ Error fetching balance:', error.message);
      return { hbars: "5.0", tokens: "0" };
    }
  }

  async transferTokens(toAccountId, amount) {
    if (!this.client || !this.giveTokenId || this.giveTokenId === '0.0.0') {
      console.log(`📱 Simulating token transfer: ${amount} GIVE to ${toAccountId}`);
      return { success: true, transactionId: `simulated-${Date.now()}` };
    }

    try {
      const transaction = new TransferTransaction()
        .addTokenTransfer(this.giveTokenId, this.client.operatorAccountId, -amount)
        .addTokenTransfer(this.giveTokenId, toAccountId, amount);

      const txResponse = await transaction.execute(this.client);
      const receipt = await txResponse.getReceipt(this.client);
      console.log(`✅ Transferred ${amount} GIVE tokens to ${toAccountId}`);
      return {
        success: true,
        transactionId: txResponse.transactionId.toString(),
        status: receipt.status.toString()
      };
    } catch (error) {
      console.error('❌ Token transfer failed:', error);
      return { success: false, error: error.message };
    }
  }

  async transferHbarToTreasury(fromAccountId, hbarAmount) {
    if (!this.client) {
      console.log(`💰 Simulating HBAR transfer: ${hbarAmount} from ${fromAccountId} to treasury`);
      return { success: true, transactionId: `simulated-hbar-${Date.now()}` };
    }

    try {
      const transaction = new TransferTransaction()
        .addHbarTransfer(fromAccountId, new Hbar(-hbarAmount))
        .addHbarTransfer(this.client.operatorAccountId, new Hbar(hbarAmount))
        .setTransactionMemo("Reward redemption - Give2Get");

      const txResponse = await transaction.execute(this.client);
      const receipt = await txResponse.getReceipt(this.client);
      console.log(`💰 Transferred ${hbarAmount} HBAR from ${fromAccountId} to treasury`);
      return {
        success: true,
        transactionId: txResponse.transactionId.toString(),
        status: receipt.status.toString()
      };
    } catch (error) {
      console.error('❌ HBAR transfer failed:', error);
      return { success: false, error: error.message };
    }
  }

  async createGiveToken() {
    if (!this.client) {
      console.log('❌ Cannot create token - Hedera client not initialized');
      return null;
    }

    try {
      const transaction = await new TokenCreateTransaction()
        .setTokenName("Give2Get Token")
        .setTokenSymbol("GIVE")
        .setTreasuryAccountId(this.client.operatorAccountId)
        .setInitialSupply(1000000)
        .setDecimals(0)
        .execute(this.client);

      const receipt = await transaction.getReceipt(this.client);
      const tokenId = receipt.tokenId.toString();
      console.log(`✅ Created GIVE token: ${tokenId}`);
      return tokenId;
    } catch (error) {
      console.error('❌ Token creation failed:', error);
      return null;
    }
  }

  encryptPrivateKey(privateKey) {
    const algorithm = 'aes-256-gcm';
    const key = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'default-key', 'salt', 32);
    const iv = crypto.randomBytes(16);
    
    const cipher = crypto.createCipher(algorithm, key);
    cipher.setAAD(Buffer.from('give2get'));
    
    let encrypted = cipher.update(privateKey, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    return {
      iv: iv.toString('hex'),
      data: encrypted,
      authTag: authTag.toString('hex')
    };
  }

  decryptPrivateKey(encryptedData) {
    const algorithm = 'aes-256-gcm';
    const key = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'default-key', 'salt', 32);
    const iv = Buffer.from(encryptedData.iv, 'hex');
    
    const decipher = crypto.createDecipher(algorithm, key);
    decipher.setAAD(Buffer.from('give2get'));
    decipher.setAuthTag(Buffer.from(encryptedData.authTag, 'hex'));
    
    let decrypted = decipher.update(encryptedData.data, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }

  cleanup() {
    if (this.client) {
      try {
        this.client.close && this.client.close();
        console.log('✅ Hedera client connections closed');
      } catch (error) {
        console.log('Hedera cleanup error:', error.message);
      }
    }
  }
}

// ✅ FIXED: Use named export for ES6
export const hederaService = new HederaService();
export default hederaService;
export const dynamic = "force-dynamic";
export const revalidate = 0;
import { NextResponse } from 'next/server';
import { hederaService } from '@/lib/hedera';
import { hash } from 'bcryptjs';

// In production, you'd use a database like PostgreSQL
// For now, we'll simulate user storage
const users = new Map();

export async function POST(request) {
  try {
    const { email, password, name } = await request.json();

    // Check if user already exists
    if (users.has(email)) {
      return NextResponse.json(
        { success: false, error: 'User already exists' },
        { status: 400 }
      );
    }

    // Create Hedera account for user
    const hederaAccount = await hederaService.createUserAccount(1); // 1 HBAR initial balance

    // Hash password (in production)
    const hashedPassword = await hash(password, 12);

    // Store user data
    const user = {
      id: Date.now().toString(),
      email,
      name,
      password: hashedPassword,
      hederaAccountId: hederaAccount.accountId,
      hederaPrivateKey: hederaAccount.privateKey, // In production, encrypt this!
      createdAt: new Date().toISOString()
    };

    users.set(email, user);

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        hederaAccountId: user.hederaAccountId,
        createdAt: user.createdAt
      },
      message: 'User registered successfully'
    });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

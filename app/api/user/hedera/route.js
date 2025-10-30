export const dynamic = "force-dynamic";
export const revalidate = 0;
// app/api/user/hedera/route.js
import { getServerSession } from "next-auth/next"
import { authOptions } from '@/lib/auth-options';

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    console.log('Hedera API called for user:', session.user.id)

    // Mock Hedera data - replace with real Hedera queries
    const hederaData = {
      accountId: `0.0.${1000000 + Math.floor(Math.random() * 9000000)}`,
      balance: (847.50 + Math.random() * 100).toFixed(2),
      network: "testnet",
      status: "active"
    }

    console.log('Returning Hedera data:', hederaData)

    return new Response(JSON.stringify(hederaData), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Hedera API error:', error)
    
    // Fallback data
    const fallbackData = {
      accountId: "0.0.1234567",
      balance: "847.50",
      network: "testnet",
      status: "active"
    }

    return new Response(JSON.stringify(fallbackData), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

// Explicitly handle unsupported methods
export async function POST() {
  return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  })
}

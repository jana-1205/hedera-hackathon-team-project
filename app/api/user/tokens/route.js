export const dynamic = "force-dynamic";
export const revalidate = 0;
// app/api/user/tokens/route.js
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

    console.log('Tokens API called for user:', session.user.id)

    const tokens = [
      {
        id: `0.0.${1000000 + Math.floor(Math.random() * 9000000)}`,
        name: "Impact Token",
        balance: Math.floor(150 + Math.random() * 50),
        value: "ITK"
      },
      {
        id: `0.0.${1000000 + Math.floor(Math.random() * 9000000)}`, 
        name: "Reward Token",
        balance: Math.floor(75 + Math.random() * 25),
        value: "RTK"
      },
      {
        id: `0.0.${1000000 + Math.floor(Math.random() * 9000000)}`,
        name: "Community Token", 
        balance: Math.floor(200 + Math.random() * 100),
        value: "CMT"
      }
    ]

    const totalTokens = tokens.reduce((sum, token) => sum + token.balance, 0)

    const tokenData = {
      totalTokens: totalTokens,
      tokens: tokens,
      user: session.user.email
    }

    console.log('Returning token data:', tokenData)

    return new Response(JSON.stringify(tokenData), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Tokens API error:', error)
    
    const fallbackData = {
      totalTokens: 847,
      tokens: [],
      error: "Using fallback data"
    }

    return new Response(JSON.stringify(fallbackData), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

export async function POST() {
  return new Response(JSON.stringify({ error: "Method Not Allowed" }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  })
}

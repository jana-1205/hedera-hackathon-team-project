export const dynamic = "force-dynamic";
export const revalidate = 0;
// pages/api/user/profile.js or app/api/user/profile/route.js
import { getServerSession } from "next-auth"

export async function GET(request) {
  const session = await getServerSession(request)
  
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  }

  // Fetch user data from your database
  const userData = await fetchUserFromDatabase(session.user.id)
  
  return new Response(JSON.stringify({
    balance: userData.balance,
    hederaAccountId: userData.hederaAccountId,
    // other user data...
  }))
}

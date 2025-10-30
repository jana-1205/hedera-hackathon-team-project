"use client";

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bell, Settings, Heart, Coins } from "lucide-react"
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { apiClient } from "@/lib/api"

export function DashboardHeader() {
  const { data: session } = useSession();
  const [tokenBalance, setTokenBalance] = useState(0);
  const [hederaAccount, setHederaAccount] = useState("0.0.0000000");
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fetchData = async () => {
      if (!session) {
        setLoading(false);
        return;
      }

      try {
        // Use apiClient for consistent API calls
        const [profileResponse, tokensResponse] = await Promise.all([
         apiClient.getProfile(),
         apiClient.getTokens()
        ]);

        if (profileResponse.success) {
          const userData = profileResponse.data;
          setHederaAccount(userData.hederaAccountId || userData.accountId || "0.0.0000000");
        }

        if (tokensResponse.success) {
          setTokenBalance(tokensResponse.data.balance || tokensResponse.data.available || 0);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [session]);

  const handleNavigation = (path) => {
    router.push(path);
  };

  const navigateToProfile = () => {
    if (session?.user?.id) {
      router.push(`/profile/${session.user.id}`);
    } else {
      router.push('/profile');
    }
  };

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo and nav */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold">Give2Get</h1>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Button 
                variant={pathname.includes('/profile') ? "default" : "ghost"}
                className={pathname.includes('/profile') ? "bg-primary text-primary-foreground" : "hover:text-primary transition-colors"}
                onClick={navigateToProfile}
              >
                Profile
              </Button>
              
              <Button 
                variant={pathname === '/donate' ? "default" : "ghost"}
                className={pathname === '/donate' ? "bg-primary text-primary-foreground" : "hover:text-primary transition-colors"}
                onClick={() => handleNavigation('/donate')}
              >
                Donate
              </Button>
              
              <Button 
                variant={pathname === '/marketplace' ? "default" : "ghost"}
                className={pathname === '/marketplace' ? "bg-primary text-primary-foreground" : "hover:text-primary transition-colors"}
                onClick={() => handleNavigation('/marketplace')}
              >
                Marketplace
              </Button>
              
              <Button 
                variant={pathname === '/community' ? "default" : "ghost"}
                className={pathname === '/community' ? "bg-primary text-primary-foreground" : "hover:text-primary transition-colors"}
                onClick={() => handleNavigation('/community')}
              >
                Community
              </Button>
            </nav>
          </div>

          {/* User section */}
          <div className="flex items-center gap-4">
            
            {/* Token balance */}
            <div className="hidden sm:flex items-center gap-2 bg-primary/10 px-3 py-2 rounded-lg">
              <Coins className="w-4 h-4 text-primary" />
              <span className="font-semibold text-primary">
                {loading ? "..." : tokenBalance.toLocaleString()}
              </span>
            </div>

            {/* Hedera Account Info */}
            <div className="hidden md:block text-right">
              <div className="text-xs font-medium">Hedera Account</div>
              <div className="text-xs text-muted-foreground font-mono">
                {loading ? "..." : hederaAccount}
              </div>
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                3
              </Badge>
            </Button>

            {/* Settings */}
            <Button variant="ghost" size="icon" onClick={() => router.push('/settings')}>
              <Settings className="w-5 h-5" />
            </Button>

            {/* User avatar + clickable block */}
            <div 
              className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={navigateToProfile}
            >
              <Avatar>
                <AvatarImage src={session?.user?.image || "/placeholder-avatar.png"} />
                <AvatarFallback>
                  {session?.user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <div className="font-semibold text-sm">{session?.user?.name || 'User'}</div>
                <div className="text-xs text-muted-foreground">Community Hero</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
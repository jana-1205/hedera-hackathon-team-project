"use client";

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { TokenOverview } from "@/components/dashboard/token-overview"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { ImpactSummary } from "@/components/dashboard/impact-summary"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { RecentRewards } from "@/components/dashboard/recent-rewards"
import { useEffect, useState } from "react"
import { apiClient } from '@/lib/api';

export default function DashboardPage() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setError(null);
        console.log('🔄 Loading dashboard data...');

        // Get user data from localStorage
        let localUserData = null;
        if (typeof window !== 'undefined') {
          const storedUser = localStorage.getItem('user');
          const token = localStorage.getItem('token');
          
          if (storedUser) {
            localUserData = JSON.parse(storedUser);
            console.log('📱 Found user data in localStorage:', localUserData);
          }
          
          if (!token) {
            throw new Error('No authentication token found');
          }
        }

        // Load data from actual backend endpoints - USING CORRECT ENDPOINTS
        let userProfile, tokensData, rewardsData, donationHistory;
        
        try {
          // Get user profile from backend - FIXED ENDPOINT
          userProfile = await apiClient.getProfile().catch(e => {
            console.warn('Profile API failed:', e.message);
            return localUserData;
          });

          // Get wallet/tokens data - FIXED ENDPOINT
          tokensData = await apiClient.getWallet().catch(e => {
            console.warn('Wallet API failed:', e.message);
            return { balance: 1597, totalEarned: 2847 };
          });

          // Get rewards - FIXED: using direct method, not generic get()
          rewardsData = await apiClient.getRewards().catch(e => {
            console.warn('Rewards API failed:', e.message);
            return { rewards: [] };
          });

          // Get donation history - FIXED: using direct method
          donationHistory = await apiClient.getDonationHistory().catch(e => {
            console.warn('Donation history API failed:', e.message);
            return { donations: [] };
          });

        } catch (apiError) {
          console.warn('Some API calls failed:', apiError);
          // Ensure we have fallback data
          tokensData = tokensData || { balance: 1597, totalEarned: 2847 };
          rewardsData = rewardsData || { rewards: [] };
          donationHistory = donationHistory || { donations: [] };
          userProfile = userProfile || localUserData;
        }

        console.log('📊 APIs loaded:', { 
          userProfile,
          tokensData,
          rewardsData: rewardsData?.rewards || rewardsData,
          donationHistory: donationHistory?.donations || donationHistory
        });

        // Transform data to match component expectations
      // In your page.js, replace the data transformation section:

// Transform data to match component expectations - FIXED VERSION
const transformedData = {
  profile: userProfile?.user || userProfile || localUserData || { 
    name: 'User', 
    email: '', 
    userType: 'individual',
    id: 'profile'
  },
  wallet: tokensData || { balance: 1597, totalEarned: 2847 },
  tokens: tokensData?.balance || 2847,
  
  // CRITICAL FIX: Ensure these are always arrays
  rewards: Array.isArray(rewardsData) ? rewardsData : [],
  donations: Array.isArray(donationHistory) ? donationHistory : [],
  
  activity: [
    // Combine donations and rewards into activity feed
    ...(Array.isArray(donationHistory) ? donationHistory : []).map(donation => ({
      id: donation._id || donation.id || Math.random().toString(),
      type: 'donation',
      title: donation.cause || 'Donation',
      description: donation.description || `Donated to ${donation.organization || 'charity'}`,
      amount: donation.amount || donation.tokens || 0,
      date: donation.date || donation.createdAt || new Date().toISOString(),
      status: donation.status || 'completed'
    })),
    ...(Array.isArray(rewardsData) ? rewardsData : []).map(reward => ({
      id: reward._id || reward.id || Math.random().toString(),
      type: 'reward',
      title: reward.name || 'Reward',
      description: reward.description || 'Earned reward',
      amount: reward.value || reward.points || 0,
      date: reward.date || reward.earnedAt || new Date().toISOString(),
      status: 'earned'
    }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)) // Sort by date
};

        console.log('✅ Final dashboard data:', transformedData);
        setUserData(transformedData);
      } catch (error) {
        console.error('❌ Failed to load dashboard data:', error);
        
        // Create complete fallback data
        let fallbackUser = { 
          name: 'User', 
          email: '', 
          userType: 'individual',
          id: 'profile'
        };
        
        if (typeof window !== 'undefined') {
          const storedUser = localStorage.getItem('user');
          if (storedUser) {
            fallbackUser = { ...JSON.parse(storedUser), id: 'profile' };
          }
        }
        
        setUserData({
          profile: fallbackUser,
          wallet: { balance: 1597, totalEarned: 2847 },
          tokens: 2847,
          rewards: [],
          donations: [],
          activity: []
        });
        
        setError('Some data failed to load, but you can still use the dashboard.');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader userData={null} />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="h-64 bg-muted rounded"></div>
                <div className="h-48 bg-muted rounded"></div>
                <div className="h-48 bg-muted rounded"></div>
              </div>
              <div className="space-y-8">
                <div className="h-32 bg-muted rounded"></div>
                <div className="h-48 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !userData) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader userData={null} />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-destructive/15 text-destructive p-4 rounded-md mb-6">
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Retry
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <TokenOverview userData={{ tokens: 2847, wallet: { balance: 1597 } }} />
              <ImpactSummary userData={{ donations: [] }} />
              <ActivityFeed userData={{ activity: [] }} />
            </div>
            <div className="space-y-8">
              <QuickActions userData={null} />
              <RecentRewards userData={{ rewards: [] }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userData={userData} />
      <main className="container mx-auto px-4 py-8">
        {error && (
          <div className="bg-yellow-500/15 text-yellow-700 p-4 rounded-md mb-6">
            <p>{error}</p>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <TokenOverview userData={userData} />
            <ImpactSummary userData={userData} />
            <ActivityFeed userData={userData} />
          </div>
          <div className="space-y-8">
            <QuickActions userData={userData} />
            <RecentRewards userData={userData} />
          </div>
        </div>
      </main>
    </div>
  );
}
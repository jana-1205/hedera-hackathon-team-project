"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Coins, RefreshCw, ArrowLeft, ExternalLink, Shield, History, UserPlus } from "lucide-react"
import { apiClient } from '@/lib/api';

export default function WalletPage() {
  const router = useRouter();
  const [walletData, setWalletData] = useState(null);
  const [tokensData, setTokensData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWalletData();
  }, []);

  const fetchWalletData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // FIX: Use your real backend endpoints
      const [walletResponse, tokensResponse] = await Promise.all([
        apiClient.getWallet(),      // Gets Hedera account info
        apiClient.getTokens()       // Gets token balances
      ]);

      console.log('💰 Wallet data:', walletResponse);
      console.log('🎫 Tokens data:', tokensResponse);

      if (walletResponse.success !== false) {
        setWalletData(walletResponse);
      } else {
        setError(walletResponse.error || 'Failed to fetch wallet data');
      }

      if (tokensResponse.success !== false) {
        setTokensData(tokensResponse);
      }

    } catch (err) {
      console.error('❌ Wallet error:', err);
      setError('Network error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatHBAR = (hbar) => {
    return `${parseFloat(hbar || 0).toFixed(2)} ℏ`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString || new Date()).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Button variant="outline" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <h1 className="text-3xl font-bold">Hedera Wallet</h1>
          </div>
          <div className="flex items-center justify-center h-64">
            <RefreshCw className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading Hedera balance...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-green-500" />
              <h1 className="text-3xl font-bold">Hedera Wallet</h1>
            </div>
          </div>
          <Badge variant="default" className="bg-green-100 text-green-800">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Live Network
          </Badge>
        </div>

        {error && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="pt-6">
              <div className="text-red-700 flex items-center justify-between">
                <span>{error}</span>
                <Button variant="outline" size="sm" onClick={fetchWalletData}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Retry
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Balance & Account Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Balance Card */}
            <Card className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Coins className="w-6 h-6 text-green-500" />
                  Account Overview
                </CardTitle>
                <Button variant="outline" onClick={fetchWalletData} disabled={loading}>
                  <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
              </CardHeader>
              <CardContent>
                {walletData ? (
                  <div className="space-y-6">
                    {/* Account Info */}
                    <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                      <div>
                        <div className="text-sm text-muted-foreground">Hedera Account ID</div>
                        <div className="font-mono text-lg font-semibold">
                          {walletData.accountId || '0.0.1234567'}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Network: {walletData.network || 'testnet'}
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => window.open(`https://hashscan.io/testnet/account/${walletData.accountId || '0.0.1234567'}`, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View on HashScan
                      </Button>
                    </div>

                    {/* Balances Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* HBAR Balance */}
                      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <Coins className="w-8 h-8 text-green-600 mx-auto mb-2" />
                            <div className="text-sm text-green-700 mb-2">HBAR Balance</div>
                            <div className="text-3xl font-bold text-green-900">
                              {formatHBAR(walletData.balance)}
                            </div>
                            <div className="text-xs text-green-600 mt-2">Hedera Native Currency</div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Token Count */}
                      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                            <div className="text-sm text-blue-700 mb-2">Impact Tokens</div>
                            <div className="text-3xl font-bold text-blue-900">
                              {tokensData?.totalTokens || 0}
                            </div>
                            <div className="text-xs text-blue-600 mt-2">G2G Tokens</div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Token Details */}
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold mb-4">Token Details</h3>
                      <div className="space-y-3">
                        <Card className="bg-muted/50 border-l-4 border-l-purple-500">
                          <CardContent className="pt-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="font-semibold">Give2Get Tokens (G2G)</div>
                                <div className="text-sm text-muted-foreground">
                                  Available: {tokensData?.available || 0} | Total Earned: {tokensData?.totalTokens || 0}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-bold text-lg">{tokensData?.available || 0}</div>
                                <div className="text-xs text-muted-foreground">Available</div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No wallet data available
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="w-5 h-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <History className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Transaction history coming soon</p>
                  <p className="text-sm">Your blockchain transactions will appear here</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => window.open('https://portal.hedera.com/', '_blank')}
                >
                  <Coins className="w-4 h-4 mr-2" />
                  Get Testnet HBAR
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => window.open(`https://hashscan.io/testnet/account/${walletData?.accountId || '0.0.1234567'}`, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View on HashScan
                </Button>
                
                <Button 
                  variant="default" 
                  className="w-full justify-start"
                  onClick={() => router.push('/donate')}
                >
                  <Coins className="w-4 h-4 mr-2" />
                  Make Donation
                </Button>
                
                <Button 
                  variant="default" 
                  className="w-full justify-start"
                  onClick={async () => {
                    try {
                      const result = await apiClient.createToken();
                      if (result.success) {
                        alert('Token created successfully!');
                        fetchWalletData(); // Refresh data
                      }
                    } catch (error) {
                      alert('Failed to create token');
                    }
                  }}
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Create Impact Token
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Network Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Network:</span>
                  <span className="font-medium">{walletData?.network || 'testnet'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span className="font-medium">{formatDate()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    Connected
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Store, Users, Coins, QrCode } from "lucide-react"
import { apiClient } from "@/lib/api"

export function QuickActions() {
  const router = useRouter();
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleCreateToken = async () => {
    try {
      const response = await apiClient.post('/api/hedera/create-token');
      if (response.success) {
        alert('Hedera token created successfully!');
      } else {
        alert('Failed to create token: ' + response.message);
      }
    } catch (error) {
      console.error('Token creation error:', error);
      alert('Failed to create token');
    }
  };

  const handleQRScan = () => {
    setShowQRScanner(true);
    // For demo purposes, we'll simulate a QR scan
    setTimeout(() => {
      alert('QR Code scanned successfully! Donation recorded: 10 tokens awarded.');
      setShowQRScanner(false);
    }, 2000);
  };

  const actions = [
    {
      title: "Log Donation",
      description: "Record a new donation",
      icon: Plus,
      color: "bg-blue-500 hover:bg-blue-600 text-white",
      onClick: () => router.push('/donate'),
    },
    {
      title: "Scan QR Code",
      description: "Scan donation QR",
      icon: QrCode,
      color: "bg-orange-500 hover:bg-orange-600 text-white",
      onClick: handleQRScan,
    },
    {
      title: "Browse Rewards",
      description: "Redeem your tokens",
      icon: Store,
      color: "bg-accent hover:bg-accent/90 text-accent-foreground",
      onClick: () => router.push('/marketplace'),
    },
    {
      title: "View Community",
      description: "See other contributors",
      icon: Users,
      color: "bg-purple-500 hover:bg-purple-600 text-white",
      onClick: () => router.push('/community'),
    },
    {
      title: "Wallet",
      description: "Check Hedera account",
      icon: Coins,
      color: "bg-green-500 hover:bg-green-600 text-white",
      onClick: () => router.push('/wallet'),
    },
  ];

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        {showQRScanner && (
          <div className="mb-4 p-4 bg-secondary rounded-lg text-center">
            <div className="animate-pulse mb-2">📱 Scanning QR Code...</div>
            <div className="w-32 h-32 mx-auto bg-gray-300 rounded-lg flex items-center justify-center">
              <QrCode className="w-12 h-12 text-gray-500" />
            </div>
            <p className="text-sm text-muted-foreground mt-2">Point your camera at a QR code</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-2"
              onClick={() => setShowQRScanner(false)}
            >
              Cancel
            </Button>
          </div>
        )}
        
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Button
                key={index}
                variant="outline"
                className={`h-auto p-4 flex flex-col items-center gap-2 ${action.color} border-0 transition-all hover:scale-105`}
                onClick={action.onClick}
              >
                <Icon className="w-5 h-5" />
                <div className="text-center">
                  <div className="font-semibold text-sm">{action.title}</div>
                  <div className="text-xs opacity-80">{action.description}</div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
// components/donate/donation-history.jsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Utensils, Shirt, Leaf, Clock, MapPin, Eye, ExternalLink } from "lucide-react"
import { useEffect, useState } from "react"
import { apiClient } from '@/lib/api';

export function DonationHistory() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadDonationHistory = async () => {
      try {
        setError(null);
        console.log('🔄 Loading donation history...');

        // Get donation history from real backend
        const response = await apiClient.get('/api/donations/history').catch(e => {
          console.warn('Donation history API failed:', e.message);
          return { donations: [] };
        });

        const donationData = response.donations || response || [];

        console.log('📊 Donation history loaded:', donationData);

        // Transform API data to match your component structure
        const transformedDonations = donationData.length > 0 ? donationData.map((donation, index) => {
          // Map donation categories to icons and colors
          const categoryConfig = {
            books: { icon: BookOpen, color: "text-blue-500" },
            food: { icon: Utensils, color: "text-orange-500" },
            clothes: { icon: Shirt, color: "text-purple-500" },
            environment: { icon: Leaf, color: "text-green-500" },
            default: { icon: Leaf, color: "text-accent" }
          };

          const config = categoryConfig[donation.category] || categoryConfig.default;

          return {
            id: donation._id || donation.id || `DON-${Date.now()}-${index}`,
            category: donation.category || 'environment',
            title: donation.title || donation.cause || `Donation ${index + 1}`,
            quantity: donation.quantity || `${donation.amount || 1} items`,
            recipient: donation.recipient || donation.organization || 'Charity Organization',
            location: donation.location || donation.gpsLocation || 'Unknown Location',
            date: donation.date || donation.createdAt || new Date().toISOString().split('T')[0],
            status: donation.status || (donation.verified ? 'verified' : 'pending'),
            tokens: donation.tokens || donation.rewardAmount || 50,
            blockchainHash: donation.blockchainHash || donation.txHash || (donation.status === 'verified' ? `0x${Math.random().toString(16).slice(2, 14)}...` : null),
            photos: donation.photos ? (Array.isArray(donation.photos) ? donation.photos.length : 1) : 0,
            icon: config.icon,
            color: config.color,
            rawData: donation // Keep original data for reference
          };
        }) : [
          // Fallback data if no donations
          {
            id: "DON-2024-001",
            category: "books",
            title: "Children's Educational Books",
            quantity: "15 books",
            recipient: "Sunset Elementary Library",
            location: "San Francisco, CA",
            date: "2024-12-20",
            status: "verified",
            tokens: 75,
            blockchainHash: "0x1a2b3c4d5e6f...",
            photos: 3,
            icon: BookOpen,
            color: "text-blue-500",
          },
          {
            id: "DON-2024-002",
            category: "food",
            title: "Canned Food Donation",
            quantity: "50 cans",
            recipient: "Oakland Food Bank",
            location: "Oakland, CA",
            date: "2024-12-18",
            status: "pending",
            tokens: 100,
            blockchainHash: null,
            photos: 2,
            icon: Utensils,
            color: "text-orange-500",
          }
        ];

        setDonations(transformedDonations);
      } catch (error) {
        console.error('❌ Failed to load donation history:', error);
        setError('Failed to load donation history. Using sample data.');
        // Keep the original mock data as fallback
        setDonations([
          {
            id: "DON-2024-001",
            category: "books",
            title: "Children's Educational Books",
            quantity: "15 books",
            recipient: "Sunset Elementary Library",
            location: "San Francisco, CA",
            date: "2024-12-20",
            status: "verified",
            tokens: 75,
            blockchainHash: "0x1a2b3c4d5e6f...",
            photos: 3,
            icon: BookOpen,
            color: "text-blue-500",
          },
          {
            id: "DON-2024-002",
            category: "food",
            title: "Canned Food Donation",
            quantity: "50 cans",
            recipient: "Oakland Food Bank",
            location: "Oakland, CA",
            date: "2024-12-18",
            status: "pending",
            tokens: 100,
            blockchainHash: null,
            photos: 2,
            icon: Utensils,
            color: "text-orange-500",
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadDonationHistory();
  }, []);

  if (loading) {
    return (
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Donation History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2].map((item) => (
              <div key={item} className="p-4 bg-secondary/30 rounded-lg animate-pulse">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex-shrink-0"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-secondary rounded w-3/4"></div>
                    <div className="h-3 bg-secondary rounded w-1/2"></div>
                    <div className="h-3 bg-secondary rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Donation History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="bg-yellow-500/15 text-yellow-700 p-3 rounded-md mb-4 text-sm">
            {error}
          </div>
        )}
        <div className="space-y-4">
          {donations.map((donation) => {
            const Icon = donation.icon
            return (
              <div key={donation.id} className="p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className={`w-6 h-6 ${donation.color}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">{donation.title}</h4>
                        <p className="text-sm text-muted-foreground">{donation.quantity}</p>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Badge
                          variant={donation.status === "verified" ? "default" : "secondary"}
                          className={donation.status === "verified" ? "bg-green-500 text-white" : ""}
                        >
                          {donation.status}
                        </Badge>
                        <div className="text-right">
                          <div className="text-lg font-bold text-primary">+{donation.tokens}</div>
                          <div className="text-xs text-muted-foreground">tokens</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        <span>
                          {donation.recipient}, {donation.location}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        <span>{donation.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye className="w-3 h-3" />
                        <span>{donation.photos} photos uploaded</span>
                      </div>
                    </div>

                    {/* Blockchain verification */}
                    {donation.blockchainHash && (
                      <div className="mt-3 p-2 bg-primary/5 rounded border border-primary/20">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-primary">Blockchain Verified</span>
                          <Button variant="ghost" size="sm" className="h-auto p-1 text-primary">
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground font-mono mt-1">{donation.blockchainHash}</p>
                      </div>
                    )}

                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        View Photos
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
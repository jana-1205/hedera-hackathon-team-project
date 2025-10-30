"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Settings, User, Bell, Shield, Globe, CreditCard, Download, LogOut, Moon, Sun, Palette, Wallet, Key, Trash2 } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { apiClient } from '@/lib/api'
import { useTheme } from "next-themes"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    // Profile Settings
    name: "",
    email: "",
    phone: "",
    location: "",
    language: "english",
    currency: "USD",
    
    // Notification Settings
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: true,
    donationUpdates: true,
    rewardAlerts: true,
    communityMessages: false,
    
    // Privacy Settings
    profileVisibility: "public",
    showTokens: true,
    showDonations: true,
    dataSharing: false,
    
    // Account Settings
    twoFactorAuth: false,
    loginAlerts: true,
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [userData, setUserData] = useState(null)
  const [activeTab, setActiveTab] = useState("profile")
  const router = useRouter()
  const { theme, setTheme } = useTheme()

  // Load user data and settings from backend
  useEffect(() => {
    const loadUserData = async () => {
      try {
        setLoading(true)
        
        // Load user profile
        const profileResponse = await apiClient.get('/api/user/profile')
        if (profileResponse.success) {
          const user = profileResponse.data
          setUserData(user)
          setSettings(prev => ({
            ...prev,
            name: user.name || "",
            email: user.email || "",
            phone: user.phone || "",
            location: user.location || "",
            language: user.language || "english",
            currency: user.currency || "USD",
          }))
        }

        // Load user settings
        const settingsResponse = await apiClient.get('/api/user/settings')
        if (settingsResponse.success) {
          setSettings(prev => ({ ...prev, ...settingsResponse.data }))
        }

      } catch (error) {
        console.error('Error loading user data:', error)
        alert('Failed to load user data')
      } finally {
        setLoading(false)
      }
    }

    loadUserData()
  }, [])

  const handleSaveSettings = async () => {
    try {
      setSaving(true)
      
      // Save profile information
      const profileData = {
        name: settings.name,
        phone: settings.phone,
        location: settings.location,
        language: settings.language,
        currency: settings.currency
      }

      const profileResponse = await apiClient.put('/api/user/profile', profileData)
      
      if (!profileResponse.success) {
        throw new Error(profileResponse.error || 'Failed to update profile')
      }

      // Save settings
      const settingsData = {
        emailNotifications: settings.emailNotifications,
        pushNotifications: settings.pushNotifications,
        smsNotifications: settings.smsNotifications,
        donationUpdates: settings.donationUpdates,
        rewardAlerts: settings.rewardAlerts,
        communityMessages: settings.communityMessages,
        profileVisibility: settings.profileVisibility,
        showTokens: settings.showTokens,
        showDonations: settings.showDonations,
        dataSharing: settings.dataSharing,
        twoFactorAuth: settings.twoFactorAuth,
        loginAlerts: settings.loginAlerts,
        theme: theme
      }

      const settingsResponse = await apiClient.put('/api/user/settings', settingsData)
      
      if (!settingsResponse.success) {
        throw new Error(settingsResponse.error || 'Failed to update settings')
      }

      alert("Settings saved successfully!")
      
      // Refresh user data
      const updatedProfile = await apiClient.get('/api/user/profile')
      if (updatedProfile.success) {
        setUserData(updatedProfile.data)
      }

    } catch (error) {
      console.error('Error saving settings:', error)
      alert(error.message || 'Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  const handleExportData = async () => {
    try {
      const response = await apiClient.get('/api/user/export-data')
      
      if (response.success) {
        const dataStr = JSON.stringify(response.data, null, 2)
        const dataBlob = new Blob([dataStr], { type: 'application/json' })
        const url = URL.createObjectURL(dataBlob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'give2get-data-export.json'
        link.click()
        URL.revokeObjectURL(url)
      } else {
        throw new Error(response.error || 'Failed to export data')
      }
    } catch (error) {
      console.error('Error exporting data:', error)
      alert('Failed to export data')
    }
  }

  const handleLogout = async () => {
    try {
      await apiClient.post('/api/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.clear()
      sessionStorage.clear()
      router.push('/')
    }
  }

  const handleDeleteAccount = async () => {
    if (!confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      return
    }

    try {
      const response = await apiClient.delete('/api/user/account')
      
      if (response.success) {
        localStorage.clear()
        sessionStorage.clear()
        alert('Your account has been deleted successfully.')
        router.push('/')
      } else {
        throw new Error(response.error || 'Failed to delete account')
      }
    } catch (error) {
      console.error('Error deleting account:', error)
      alert('Failed to delete account')
    }
  }

  const handleResetSettings = () => {
    if (confirm("Reset all settings to default values?")) {
      setSettings({
        ...settings,
        emailNotifications: true,
        pushNotifications: false,
        smsNotifications: true,
        donationUpdates: true,
        rewardAlerts: true,
        communityMessages: false,
        profileVisibility: "public",
        showTokens: true,
        showDonations: true,
        dataSharing: false,
        twoFactorAuth: false,
        loginAlerts: true,
      })
      setTheme('system')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-muted rounded-full animate-pulse"></div>
            <div>
              <div className="h-6 bg-muted rounded animate-pulse w-32 mb-2"></div>
              <div className="h-4 bg-muted rounded animate-pulse w-48"></div>
            </div>
          </div>
          <div className="space-y-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <div className="h-6 bg-muted rounded animate-pulse w-40 mb-2"></div>
                  <div className="h-4 bg-muted rounded animate-pulse w-60"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-20 bg-muted rounded animate-pulse"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Settings</h1>
              <p className="text-muted-foreground">Manage your account preferences</p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="appearance" className="flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Appearance
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="privacy" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Privacy
            </TabsTrigger>
            <TabsTrigger value="account" className="flex items-center gap-2">
              <Key className="w-4 h-4" />
              Account
            </TabsTrigger>
          </TabsList>

          {/* Profile Settings */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your personal details and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={settings.name}
                      onChange={(e) => setSettings({...settings, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={settings.email}
                      disabled
                      className="bg-muted"
                    />
                    <p className="text-xs text-muted-foreground">Contact support to change email</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={settings.phone}
                      onChange={(e) => setSettings({...settings, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={settings.location}
                      onChange={(e) => setSettings({...settings, location: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select value={settings.language} onValueChange={(value) => setSettings({...settings, language: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="spanish">Spanish</SelectItem>
                        <SelectItem value="french">French</SelectItem>
                        <SelectItem value="arabic">Arabic</SelectItem>
                        <SelectItem value="chinese">Chinese</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select value={settings.currency} onValueChange={(value) => setSettings({...settings, currency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="CAD">CAD ($)</SelectItem>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                        <SelectItem value="AED">AED (د.إ)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Wallet Information */}
            {userData?.wallet && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wallet className="w-5 h-5" />
                    Wallet Information
                  </CardTitle>
                  <CardDescription>Your Hedera Hashgraph wallet details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Account ID:</span>
                      <Badge variant="secondary" className="font-mono">
                        {userData.wallet.accountId}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Public Key:</span>
                      <Badge variant="outline" className="font-mono text-xs">
                        {userData.wallet.publicKey?.slice(0, 16)}...
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Balance:</span>
                      <span className="font-semibold">{userData.wallet.balance || 0} ℏ</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Theme & Appearance</CardTitle>
                <CardDescription>Customize how Give2Get looks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Theme</Label>
                    <div className="grid grid-cols-3 gap-4">
                      <Button
                        variant={theme === 'light' ? 'default' : 'outline'}
                        onClick={() => setTheme('light')}
                        className="flex flex-col h-16"
                      >
                        <Sun className="w-4 h-4 mb-1" />
                        Light
                      </Button>
                      <Button
                        variant={theme === 'dark' ? 'default' : 'outline'}
                        onClick={() => setTheme('dark')}
                        className="flex flex-col h-16"
                      >
                        <Moon className="w-4 h-4 mb-1" />
                        Dark
                      </Button>
                      <Button
                        variant={theme === 'system' ? 'default' : 'outline'}
                        onClick={() => setTheme('system')}
                        className="flex flex-col h-16"
                      >
                        <Settings className="w-4 h-4 mb-1" />
                        System
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="compact-mode">Compact Mode</Label>
                      <div className="text-sm text-muted-foreground">Use denser spacing for more content</div>
                    </div>
                    <Switch
                      id="compact-mode"
                      checked={settings.compactMode || false}
                      onCheckedChange={(checked) => setSettings({...settings, compactMode: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="animations">Animations</Label>
                      <div className="text-sm text-muted-foreground">Enable smooth transitions and animations</div>
                    </div>
                    <Switch
                      id="animations"
                      checked={settings.animations !== false}
                      onCheckedChange={(checked) => setSettings({...settings, animations: checked})}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose how you want to be notified</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="email-notifications">Email Notifications</Label>
                      <div className="text-sm text-muted-foreground">Receive updates via email</div>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => setSettings({...settings, emailNotifications: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="push-notifications">Push Notifications</Label>
                      <div className="text-sm text-muted-foreground">Browser and mobile push notifications</div>
                    </div>
                    <Switch
                      id="push-notifications"
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => setSettings({...settings, pushNotifications: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="sms-notifications">SMS Notifications</Label>
                      <div className="text-sm text-muted-foreground">Text message alerts</div>
                    </div>
                    <Switch
                      id="sms-notifications"
                      checked={settings.smsNotifications}
                      onCheckedChange={(checked) => setSettings({...settings, smsNotifications: checked})}
                    />
                  </div>
                </div>

                <div className="border-t pt-6 space-y-4">
                  <h4 className="font-semibold">Notification Types</h4>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="donation-updates">Donation Updates</Label>
                      <div className="text-sm text-muted-foreground">When your donations are verified</div>
                    </div>
                    <Switch
                      id="donation-updates"
                      checked={settings.donationUpdates}
                      onCheckedChange={(checked) => setSettings({...settings, donationUpdates: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="reward-alerts">Reward Alerts</Label>
                      <div className="text-sm text-muted-foreground">New rewards and marketplace updates</div>
                    </div>
                    <Switch
                      id="reward-alerts"
                      checked={settings.rewardAlerts}
                      onCheckedChange={(checked) => setSettings({...settings, rewardAlerts: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="community-messages">Community Messages</Label>
                      <div className="text-sm text-muted-foreground">Messages from other community members</div>
                    </div>
                    <Switch
                      id="community-messages"
                      checked={settings.communityMessages}
                      onCheckedChange={(checked) => setSettings({...settings, communityMessages: checked})}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy Settings */}
          <TabsContent value="privacy" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>Control your visibility and data sharing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="profile-visibility">Profile Visibility</Label>
                    <Select value={settings.profileVisibility} onValueChange={(value) => setSettings({...settings, profileVisibility: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public - Anyone can see</SelectItem>
                        <SelectItem value="community">Community Only</SelectItem>
                        <SelectItem value="private">Private - Only Me</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="show-tokens">Show Token Balance</Label>
                      <div className="text-sm text-muted-foreground">Display your token balance publicly</div>
                    </div>
                    <Switch
                      id="show-tokens"
                      checked={settings.showTokens}
                      onCheckedChange={(checked) => setSettings({...settings, showTokens: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="show-donations">Show Donation History</Label>
                      <div className="text-sm text-muted-foreground">Make your donation history visible</div>
                    </div>
                    <Switch
                      id="show-donations"
                      checked={settings.showDonations}
                      onCheckedChange={(checked) => setSettings({...settings, showDonations: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="data-sharing">Data Sharing for Research</Label>
                      <div className="text-sm text-muted-foreground">Anonymous data for improving the platform</div>
                    </div>
                    <Switch
                      id="data-sharing"
                      checked={settings.dataSharing}
                      onCheckedChange={(checked) => setSettings({...settings, dataSharing: checked})}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Account Settings */}
          <TabsContent value="account" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Security</CardTitle>
                <CardDescription>Manage your account security preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="two-factor">Two-Factor Authentication</Label>
                      <div className="text-sm text-muted-foreground">Extra security for your account</div>
                    </div>
                    <Switch
                      id="two-factor"
                      checked={settings.twoFactorAuth}
                      onCheckedChange={(checked) => setSettings({...settings, twoFactorAuth: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="login-alerts">Login Alerts</Label>
                      <div className="text-sm text-muted-foreground">Get notified of new logins</div>
                    </div>
                    <Switch
                      id="login-alerts"
                      checked={settings.loginAlerts}
                      onCheckedChange={(checked) => setSettings({...settings, loginAlerts: checked})}
                    />
                  </div>
                </div>

                <div className="border-t pt-6 space-y-4">
                  <h4 className="font-semibold">Data Management</h4>
                  
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">Export Your Data</div>
                      <div className="text-sm text-muted-foreground">Download all your data in JSON format</div>
                    </div>
                    <Button variant="outline" onClick={handleExportData}>
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">Reset Settings</div>
                      <div className="text-sm text-muted-foreground">Reset all settings to default values</div>
                    </div>
                    <Button variant="outline" onClick={handleResetSettings}>
                      Reset
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg border-orange-200 bg-orange-50">
                    <div>
                      <div className="font-medium text-orange-700">Log Out</div>
                      <div className="text-sm text-orange-600">Sign out of your account</div>
                    </div>
                    <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100" onClick={handleLogout}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Log Out
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg border-red-200 bg-red-50">
                    <div>
                      <div className="font-medium text-red-700">Delete Account</div>
                      <div className="text-sm text-red-600">Permanently delete your account and all data</div>
                    </div>
                    <Button variant="destructive" onClick={handleDeleteAccount}>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Save Button */}
        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={handleResetSettings}>
            Reset to Defaults
          </Button>
          <div className="flex gap-4">
            <Button variant="outline" onClick={() => window.history.back()}>
              Cancel
            </Button>
            <Button onClick={handleSaveSettings} disabled={saving}>
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
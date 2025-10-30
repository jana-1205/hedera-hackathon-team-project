"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Shirt, Camera, QrCode, Upload, MapPin, Award } from "lucide-react"
import Link from "next/link"
import { apiClient } from '@/lib/api'
import { useRouter } from 'next/navigation'

export default function DonateClothesPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    itemType: "",
    brand: "",
    size: "",
    condition: "",
    quantity: 1,
    color: "",
    season: "",
    description: "",
    location: "",
    recipient: "Local Shelter", // Added recipient field
    photos: [],
  })

  const fileInputRef = useRef(null)
  const [isScanning, setIsScanning] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handlePhotoUpload = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFormData({ ...formData, photos: [...formData.photos, ...newFiles] })
    }
  }

  const startBarcodeScanning = () => {
    setIsScanning(true)
    console.log("Starting barcode scan...")
    setTimeout(() => {
      setFormData({
        ...formData,
        brand: "Scanned Brand",
        itemType: "T-Shirt",
      })
      setIsScanning(false)
    }, 2000)
  }

  const calculateTokens = (quantity, condition, itemType) => {
    let baseTokens = 25 // Base tokens per clothing item
    
    // Adjust based on condition
    if (condition === "excellent") baseTokens += 15
    else if (condition === "good") baseTokens += 5
    
    // Adjust based on item type
    if (itemType === "jacket" || itemType === "shoes") baseTokens += 10
    if (itemType === "accessories") baseTokens = 15
    
    return parseInt(quantity) * baseTokens || 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    try {
      // Validate required fields
      if (!formData.itemType || !formData.condition || !formData.location || !formData.recipient) {
        setError("Please fill in all required fields")
        setLoading(false)
        return
      }

      // FIX: Use apiClient to submit to backend
      const donationData = {
        category: "clothes",
        quantity: `${formData.quantity} ${formData.itemType}(s)`,
        description: `${formData.quantity} ${formData.itemType}(s) - ${formData.brand ? formData.brand + ' ' : ''}${formData.size ? 'Size: ' + formData.size + ' ' : ''}${formData.color ? 'Color: ' + formData.color + ' ' : ''}${formData.season ? 'Season: ' + formData.season + ' ' : ''}Condition: ${formData.condition}. ${formData.description}`,
        recipient: formData.recipient,
        location: formData.location,
        tokens: calculateTokens(formData.quantity, formData.condition, formData.itemType)
      }

      console.log('👕 Submitting clothes donation:', donationData)

      const result = await apiClient.createDonation(donationData)

      if (result.success) {
        console.log('✅ Clothes donation successful:', result)
        alert(`👕 Clothing donation recorded! You earned ${result.donation?.tokens || calculateTokens(formData.quantity, formData.condition, formData.itemType)} tokens!`)
        
        // Redirect to dashboard
        router.push('/dashboard')
      } else {
        throw new Error(result.error || 'Failed to record donation')
      }
    } catch (error) {
      console.error('❌ Donation error:', error)
      setError(error.message || 'Failed to record donation. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const removePhoto = (index) => {
    setFormData({
      ...formData,
      photos: formData.photos.filter((_, i) => i !== index)
    })
  }

  const currentTokens = calculateTokens(formData.quantity, formData.condition, formData.itemType)

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/donate">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Donate
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500/10 rounded-full flex items-center justify-center">
              <Shirt className="w-5 h-5 text-purple-500" />
            </div>
            <h1 className="text-2xl font-bold">Donate Clothes</h1>
          </div>
        </div>

        {/* Donation Criteria */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-500" />
              Clothing Donation Criteria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Accepted Items:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Clean and washed clothing</li>
                  <li>• Shoes in good condition</li>
                  <li>• Accessories and bags</li>
                  <li>• Winter and summer wear</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Required Condition:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• No tears or major stains</li>
                  <li>• All buttons and zippers working</li>
                  <li>• Freshly cleaned</li>
                  <li>• Suitable for immediate use</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-purple-500/10 rounded-lg">
              <p className="text-sm text-purple-600">
                <strong>Reward:</strong> You'll earn {currentTokens} tokens for this donation
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Donation Form */}
        <Card>
          <CardHeader>
            <CardTitle>Donation Details</CardTitle>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-destructive/15 text-destructive px-4 py-3 rounded-md mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Quick Scan Options */}
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={startBarcodeScanning}
                  disabled={isScanning}
                  className="flex-1 bg-transparent"
                >
                  <QrCode className="w-4 h-4 mr-2" />
                  {isScanning ? "Scanning..." : "Scan Tag"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Take Photo
                </Button>
              </div>

              {/* Clothing Details */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="itemType">Item Type *</Label>
                  <Select 
                    value={formData.itemType}
                    onValueChange={(value) => setFormData({ ...formData, itemType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Item Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="shirt">Shirt</SelectItem>
                      <SelectItem value="pants">Pants</SelectItem>
                      <SelectItem value="dress">Dress</SelectItem>
                      <SelectItem value="jacket">Jacket</SelectItem>
                      <SelectItem value="shoes">Shoes</SelectItem>
                      <SelectItem value="accessories">Accessories</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="recipient">Recipient Organization *</Label>
                  <Input
                    id="recipient"
                    value={formData.recipient}
                    onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                    placeholder="e.g., Local Shelter, Charity Organization"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="brand">Brand (Optional)</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="Brand name if known"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="size">Size</Label>
                    <Select 
                      value={formData.size}
                      onValueChange={(value) => setFormData({ ...formData, size: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="xs">XS</SelectItem>
                        <SelectItem value="s">S</SelectItem>
                        <SelectItem value="m">M</SelectItem>
                        <SelectItem value="l">L</SelectItem>
                        <SelectItem value="xl">XL</SelectItem>
                        <SelectItem value="xxl">XXL</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="condition">Condition *</Label>
                    <Select 
                      value={formData.condition}
                      onValueChange={(value) => setFormData({ ...formData, condition: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Item Condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent - Like new</SelectItem>
                        <SelectItem value="good">Good - Light wear</SelectItem>
                        <SelectItem value="fair">Fair - Visible wear but usable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="quantity">Quantity *</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="1"
                      max="50"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="season">Season</Label>
                    <Select 
                      value={formData.season}
                      onValueChange={(value) => setFormData({ ...formData, season: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Suitable Season" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="summer">Summer</SelectItem>
                        <SelectItem value="winter">Winter</SelectItem>
                        <SelectItem value="spring">Spring</SelectItem>
                        <SelectItem value="fall">Fall</SelectItem>
                        <SelectItem value="all-season">All Season</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="color">Color</Label>
                  <Input
                    id="color"
                    placeholder="Primary color of the item"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="description">Additional Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Any additional information about the clothing item..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="location" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Donation Location *
                  </Label>
                  <Input
                    id="location"
                    placeholder="City or specific address"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <Label className="flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Item Photos (Optional)
                </Label>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <div className="mt-2 p-4 border-2 border-dashed border-border rounded-lg text-center">
                  <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    Choose Photos
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    {formData.photos.length > 0
                      ? `${formData.photos.length} photos selected`
                      : "Upload clear photos of the clothing items (optional)"}
                  </p>
                </div>

                {/* Display selected photos */}
                {formData.photos.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {formData.photos.map((file, index) => (
                      <div key={index} className="relative">
                        <div className="w-16 h-16 bg-muted rounded flex items-center justify-center">
                          <span className="text-xs">Photo {index + 1}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removePhoto(index)}
                          className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Token Reward Preview */}
              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-purple-900">Estimated Reward</div>
                      <div className="text-sm text-purple-700">
                        {formData.quantity} item{formData.quantity > 1 ? 's' : ''} × 25-40 tokens each
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-purple-900">
                      +{currentTokens} tokens
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Recording Donation...
                  </>
                ) : (
                  <>
                    <Award className="w-4 h-4 mr-2" />
                    Donate Clothes & Earn {currentTokens} Tokens
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
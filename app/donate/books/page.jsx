"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, BookOpen, Camera, QrCode, Upload, MapPin, Award } from "lucide-react"
import Link from "next/link"
import { apiClient } from '@/lib/api'
import { useRouter } from 'next/navigation'

export default function DonateBooksPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    condition: "",
    quantity: 1,
    genre: "",
    language: "",
    description: "",
    location: "",
    recipient: "Local Library", // Added recipient field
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
    setTimeout(() => {
      setFormData({
        ...formData,
        title: "Scanned Book",
        author: "Unknown",
      })
      setIsScanning(false)
    }, 2000)
  }

  const calculateTokens = (quantity) => {
    return parseInt(quantity) * 75 || 0 // Increased from 10 to 75 tokens per book
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    try {
      // Validate required fields
      if (!formData.title || !formData.description || !formData.location || !formData.recipient) {
        setError("Please fill in all required fields")
        setLoading(false)
        return
      }

      // FIX: Use apiClient instead of direct fetch
      const donationData = {
        category: "books",
        quantity: `${formData.quantity} books`,
        description: `${formData.title} by ${formData.author} - ${formData.condition} condition, ${formData.genre} genre. ${formData.description}`,
        recipient: formData.recipient,
        location: formData.location,
        tokens: calculateTokens(formData.quantity) // Send calculated tokens
      }

      console.log('📚 Submitting book donation:', donationData)

      const result = await apiClient.createDonation(donationData)

      if (result.success) {
        console.log('✅ Book donation successful:', result)
        alert(`📚 Book donation recorded! You earned ${result.donation?.tokens || calculateTokens(formData.quantity)} tokens!`)
        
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
            <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-500" />
            </div>
            <h1 className="text-2xl font-bold">Donate Books</h1>
          </div>
        </div>

        {/* Donation Form */}
        <Card>
          <CardHeader>
            <CardTitle>Book Donation Details</CardTitle>
            <p className="text-muted-foreground">
              Earn {calculateTokens(formData.quantity)} tokens for your donation
            </p>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-destructive/15 text-destructive px-4 py-3 rounded-md mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Quick Scan */}
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={startBarcodeScanning}
                  disabled={isScanning}
                  className="flex-1 bg-transparent"
                >
                  <QrCode className="w-4 h-4 mr-2" />
                  {isScanning ? "Scanning..." : "Scan Barcode"}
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

              <div className="space-y-4">
                <div>
                  <Label>Book Title *</Label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter book title"
                    required
                  />
                </div>

                <div>
                  <Label>Author</Label>
                  <Input
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="Enter author name"
                  />
                </div>

                <div>
                  <Label>Condition</Label>
                  <Select onValueChange={(value) => setFormData({ ...formData, condition: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent - Like new</SelectItem>
                      <SelectItem value="good">Good - Light wear</SelectItem>
                      <SelectItem value="fair">Fair - Visible wear but readable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Quantity *</Label>
                  <Input
                    type="number"
                    min="1"
                    max="100"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                    required
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    75 tokens per book = {calculateTokens(formData.quantity)} total tokens
                  </p>
                </div>

                <div>
                  <Label>Genre</Label>
                  <Input
                    value={formData.genre}
                    onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                    placeholder="e.g., Fiction, Science, Children's"
                  />
                </div>

                <div>
                  <Label>Language</Label>
                  <Input
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    placeholder="e.g., English, Arabic, French"
                  />
                </div>

                <div>
                  <Label>Recipient Organization *</Label>
                  <Input
                    value={formData.recipient}
                    onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                    placeholder="e.g., Local Library, School, Community Center"
                    required
                  />
                </div>

                <div>
                  <Label>Description *</Label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the books, their condition, and why you're donating them..."
                    required
                  />
                </div>

                <div>
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Donation Location *
                  </Label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g., 123 Main St, City, Country"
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
                <div className="mt-2 p-4 border-2 border-dashed rounded-lg text-center">
                  <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    Choose Photos
                  </Button>
                  <p className="text-sm mt-2 text-muted-foreground">
                    {formData.photos.length > 0
                      ? `${formData.photos.length} photos selected`
                      : "Upload clear photos of the books (optional)"}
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
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-blue-900">Estimated Reward</div>
                      <div className="text-sm text-blue-700">
                        {formData.quantity} book{formData.quantity > 1 ? 's' : ''} × 75 tokens each
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-blue-900">
                      +{calculateTokens(formData.quantity)} tokens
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
                    Donate Books & Earn {calculateTokens(formData.quantity)} Tokens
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
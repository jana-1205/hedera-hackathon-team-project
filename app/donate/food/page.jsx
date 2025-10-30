"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Utensils, Camera, QrCode, Upload, MapPin, Award, Clock } from "lucide-react"
import Link from "next/link"
import { apiClient } from '@/lib/api';

export default function DonateFoodPage() {
  const [formData, setFormData] = useState({
    foodType: "",
    category: "",
    quantity: "",
    unit: "",
    expiryDate: "",
    condition: "",
    description: "",
    location: "",
    photos: [],
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState("")
  const [submissionSuccess, setSubmissionSuccess] = useState(false)
  const [isScanning, setIsScanning] = useState(false)

  const fileInputRef = useRef(null)

  const handlePhotoUpload = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFormData({ ...formData, photos: [...formData.photos, ...newFiles] })
    }
  }

  const startBarcodeScanning = () => {
    setIsScanning(true)
    console.log("Starting barcode scan for food item...")
    setTimeout(() => {
      setFormData({
        ...formData,
        foodType: "Scanned Food Item",
        category: "canned",
        quantity: "1",
        unit: "cans"
      })
      setIsScanning(false)
    }, 2000)
  }

  const removePhoto = (index) => {
    const newPhotos = [...formData.photos]
    newPhotos.splice(index, 1)
    setFormData({ ...formData, photos: newPhotos })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmissionError("")
    setSubmissionSuccess(false)

    try {
      // Prepare donation data for submission
      const donationData = {
        type: "food",
        foodType: formData.foodType,
        category: formData.category,
        quantity: parseFloat(formData.quantity) || 0,
        unit: formData.unit,
        expiryDate: formData.expiryDate,
        condition: formData.condition,
        description: formData.description,
        location: formData.location,
        // For file uploads, you'd typically use FormData, but for now we'll send metadata
        photoCount: formData.photos.length,
        estimatedTokens: calculateEstimatedTokens(),
        status: "pending" // Will be verified by admin
      }

      console.log("Submitting food donation:", donationData)

      // Submit to backend
      const response = await apiClient.post('/api/donations/food', donationData)

      if (response.success) {
        setSubmissionSuccess(true)
        console.log("Food donation submitted successfully:", response.data)
        
        // Reset form on success
        setFormData({
          foodType: "",
          category: "",
          quantity: "",
          unit: "",
          expiryDate: "",
          condition: "",
          description: "",
          location: "",
          photos: [],
        })

        // Show success message
        setTimeout(() => {
          setSubmissionSuccess(false)
        }, 5000)
      } else {
        throw new Error(response.error || 'Failed to submit food donation')
      }
    } catch (error) {
      console.error('Error submitting food donation:', error)
      setSubmissionError(error.message || 'Failed to submit donation. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const calculateEstimatedTokens = () => {
    let tokens = 0
    
    // Base tokens by category
    switch (formData.category) {
      case "grains":
        tokens = 5
        break
      case "canned":
        tokens = 8
        break
      case "fresh":
        tokens = 10
        break
      case "cooked":
        tokens = 12
        break
      case "dairy":
        tokens = 7
        break
      default:
        tokens = 5
    }
    
    // Quantity multiplier
    const quantity = parseFloat(formData.quantity) || 0
    if (quantity > 5) tokens *= 1.5
    if (quantity > 10) tokens *= 2
    if (quantity > 20) tokens *= 3
    
    // Condition bonus
    if (formData.condition === "excellent") tokens *= 1.2
    if (formData.condition === "fresh") tokens *= 1.3
    
    return Math.round(tokens)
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
            <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center">
              <Utensils className="w-5 h-5 text-orange-500" />
            </div>
            <h1 className="text-2xl font-bold">Donate Food</h1>
          </div>
        </div>

        {/* Success Message */}
        {submissionSuccess && (
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <Utensils className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-800">Donation Submitted Successfully!</h3>
                  <p className="text-green-600 text-sm">
                    Your food donation is under review. You'll receive tokens once verified.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Error Message */}
        {submissionError && (
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <Utensils className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-red-800">Submission Failed</h3>
                  <p className="text-red-600 text-sm">{submissionError}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Donation Criteria */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-orange-500" />
              Food Donation Criteria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Accepted Foods:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Canned and preserved foods</li>
                  <li>• Grains and legumes</li>
                  <li>• Dry food items</li>
                  <li>• Fresh cooked meals</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Safety Requirements:
                </h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Safe for consumption</li>
                  <li>• Not expired</li>
                  <li>• Properly stored</li>
                  <li>• Free from damage</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-orange-500/10 rounded-lg">
              <p className="text-sm text-orange-600">
                <strong>Estimated Reward:</strong> {calculateEstimatedTokens()} tokens based on food type and quantity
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
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Quick Actions */}
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Take Photo
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1 bg-transparent"
                  onClick={startBarcodeScanning}
                  disabled={isScanning}
                >
                  <QrCode className="w-4 h-4 mr-2" />
                  {isScanning ? "Scanning..." : "Scan Barcode"}
                </Button>
              </div>

              {/* Food Details */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="foodType">Food Type *</Label>
                  <Input
                    id="foodType"
                    value={formData.foodType}
                    onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                    placeholder="e.g., Rice, Lentils, Canned goods..."
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select 
                      value={formData.category} 
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="grains">Grains & Legumes</SelectItem>
                        <SelectItem value="canned">Canned Foods</SelectItem>
                        <SelectItem value="fresh">Fresh Food</SelectItem>
                        <SelectItem value="cooked">Cooked Food</SelectItem>
                        <SelectItem value="dairy">Dairy Products</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="condition">Condition</Label>
                    <Select 
                      value={formData.condition} 
                      onValueChange={(value) => setFormData({ ...formData, condition: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Food Condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fresh">Fresh</SelectItem>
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
                      step="0.1"
                      min="0"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      placeholder="e.g., 5, 10, 2.5"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="unit">Unit *</Label>
                    <Select 
                      value={formData.unit} 
                      onValueChange={(value) => setFormData({ ...formData, unit: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">Kilograms</SelectItem>
                        <SelectItem value="pieces">Pieces</SelectItem>
                        <SelectItem value="cans">Cans</SelectItem>
                        <SelectItem value="bags">Bags</SelectItem>
                        <SelectItem value="portions">Portions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="expiryDate" className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Expiry Date
                  </Label>
                  <Input
                    id="expiryDate"
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="description">Additional Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Any additional information about the food..."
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
                    placeholder="City or area"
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
                  Food Photos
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
                      : "Choose clear photos of the food"}
                  </p>
                </div>

                {/* Display selected files */}
                {formData.photos.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {formData.photos.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                        <span className="text-sm truncate">{file.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removePhoto(index)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  "Confirm Donation"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
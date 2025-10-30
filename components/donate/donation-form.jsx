"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Camera, MapPin, Upload, X } from "lucide-react"
import { apiClient } from '@/lib/api'

export function DonationForm({ onSubmitDonation }) {
  const [selectedCategory, setSelectedCategory] = useState("")
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [location, setLocation] = useState("")
  const [quantity, setQuantity] = useState("")
  const [recipient, setRecipient] = useState("")
  const [description, setDescription] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const categories = [
    { id: "books", name: "Books & Education", tokens: "50-100" },
    { id: "food", name: "Food & Nutrition", tokens: "75-150" },
    { id: "clothes", name: "Clothing & Essentials", tokens: "25-75" },
    { id: "environment", name: "Environmental", tokens: "100-200" },
  ]

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files)
    setUploadedFiles([...uploadedFiles, ...files])
  }

  const removeFile = (index) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setLocation(`${latitude}, ${longitude}`)
        },
        (error) => {
          console.error("Error getting location:", error)
          setLocation("Location access denied")
        }
      )
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      const donationData = {
        category: selectedCategory,
        quantity,
        recipient,
        description,
        location,
        files: uploadedFiles,
        estimatedTokens: categories.find(c => c.id === selectedCategory)?.tokens
      }

      // Submit to backend
      const response = await apiClient.post('/api/donations', donationData)
      
      if (response.success) {
        // Reset form
        setSelectedCategory("")
        setQuantity("")
        setRecipient("")
        setDescription("")
        setLocation("")
        setUploadedFiles([])
        
        // Call parent callback if provided
        if (onSubmitDonation) {
          onSubmitDonation(response.data)
        }
        
        alert("Donation submitted successfully! It's now under review.")
      } else {
        throw new Error(response.error || 'Failed to submit donation')
      }
    } catch (error) {
      console.error('Error submitting donation:', error)
      alert(`Failed to submit donation: ${error.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="w-5 h-5 text-primary" />
          Log New Donation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category Selection */}
          <div className="space-y-3">
            <Label>Donation Category *</Label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory} required>
              <SelectTrigger>
                <SelectValue placeholder="Select donation category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>{category.name}</span>
                      <Badge variant="secondary" className="ml-2">
                        {category.tokens} tokens
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Donation Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity/Amount *</Label>
              <Input 
                id="quantity" 
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g., 15 books, 5 bags of clothes" 
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="recipient">Recipient Organization</Label>
              <Input 
                id="recipient" 
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="e.g., Local Library, Food Bank" 
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea 
              id="description" 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your donation and its impact..." 
              className="min-h-[100px]" 
              required
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label>Location *</Label>
            <div className="flex gap-2">
              <Input 
                value={location} 
                onChange={(e) => setLocation(e.target.value)} 
                placeholder="Enter location or use GPS" 
                required
              />
              <Button type="button" variant="outline" onClick={getCurrentLocation}>
                <MapPin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Photo Upload */}
          <div className="space-y-3">
            <Label>Proof of Donation</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground mb-4">Upload photos or receipts as proof</p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => document.getElementById('file-upload').click()}
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Files
              </Button>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="space-y-2">
                <Label>Uploaded Files</Label>
                <div className="flex flex-wrap gap-2">
                  {uploadedFiles.map((file, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-2">
                      {file.name}
                      <button 
                        type="button"
                        onClick={() => removeFile(index)} 
                        className="hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Estimated Tokens */}
          {selectedCategory && (
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Estimated Token Reward</span>
                <span className="text-2xl font-bold text-primary">
                  {categories.find((c) => c.id === selectedCategory)?.tokens} tokens
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Final token amount will be determined after verification by our community validators.
              </p>
            </div>
          )}

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Donation for Verification"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
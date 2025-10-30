"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Leaf, Camera, QrCode, Upload, MapPin, Award } from "lucide-react"
import Link from "next/link"
import { apiClient } from '@/lib/api';

export default function DonateEnvironmentPage() {
  const [formData, setFormData] = useState({
    activityType: "",
    projectName: "",
    duration: "",
    participants: 1,
    location: "",
    impact: "",
    materials: "",
    description: "",
    organizationName: "",
    photos: [],
  })

  const [isScanning, setIsScanning] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState("")
  const [submissionSuccess, setSubmissionSuccess] = useState(false)

  const fileInputRef = useRef(null)

  const handlePhotoUpload = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFormData({ ...formData, photos: [...formData.photos, ...newFiles] })
    }
  }

  const startBarcodeScanning = () => {
    setIsScanning(true)
    console.log("[v0] Starting QR code scan for environmental project...")
    setTimeout(() => {
      setFormData({
        ...formData,
        projectName: "Scanned Environmental Project",
        organizationName: "Green Initiative",
      })
      setIsScanning(false)
    }, 2000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmissionError("")
    setSubmissionSuccess(false)

    try {
      // Prepare form data for submission
      const submissionData = {
        type: "environmental",
        activityType: formData.activityType,
        projectName: formData.projectName,
        duration: formData.duration,
        participants: formData.participants,
        location: formData.location,
        impact: formData.impact,
        materials: formData.materials,
        description: formData.description,
        organizationName: formData.organizationName,
        // For file uploads, you'd typically use FormData, but for now we'll send metadata
        photoCount: formData.photos.length,
        estimatedTokens: calculateEstimatedTokens(),
        status: "pending" // Will be verified by admin
      }

      console.log("Submitting environmental activity:", submissionData)

      // Submit to backend
      const response = await apiClient.post('/api/donations/environment', submissionData)

      if (response.success) {
        setSubmissionSuccess(true)
        console.log("Environmental activity submitted successfully:", response.data)
        
        // Reset form on success
        setFormData({
          activityType: "",
          projectName: "",
          duration: "",
          participants: 1,
          location: "",
          impact: "",
          materials: "",
          description: "",
          organizationName: "",
          photos: [],
        })

        // Show success message
        setTimeout(() => {
          setSubmissionSuccess(false)
        }, 5000)
      } else {
        throw new Error(response.error || 'Failed to submit environmental activity')
      }
    } catch (error) {
      console.error('Error submitting environmental activity:', error)
      setSubmissionError(error.message || 'Failed to submit activity. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const calculateEstimatedTokens = () => {
    let tokens = 0
    
    // Base tokens by activity type
    switch (formData.activityType) {
      case "tree-planting":
        tokens = 50
        break
      case "cleanup":
        tokens = 40
        break
      case "recycling":
        tokens = 30
        break
      case "awareness":
        tokens = 25
        break
      case "conservation":
        tokens = 60
        break
      default:
        tokens = 20
    }
    
    // Duration multiplier
    if (formData.duration === "3-4") tokens *= 1.5
    else if (formData.duration === "5-8") tokens *= 2
    else if (formData.duration === "full-day") tokens *= 3
    else if (formData.duration === "multiple-days") tokens *= 5
    
    // Participants bonus
    if (formData.participants > 10) tokens *= 1.2
    if (formData.participants > 50) tokens *= 1.5
    
    return Math.round(tokens)
  }

  const removePhoto = (index) => {
    const newPhotos = [...formData.photos]
    newPhotos.splice(index, 1)
    setFormData({ ...formData, photos: newPhotos })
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
            <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center">
              <Leaf className="w-5 h-5 text-green-500" />
            </div>
            <h1 className="text-2xl font-bold">Environmental Activities</h1>
          </div>
        </div>

        {/* Success Message */}
        {submissionSuccess && (
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-800">Activity Submitted Successfully!</h3>
                  <p className="text-green-600 text-sm">
                    Your environmental activity is under review. You'll receive tokens once verified.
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
                  <Leaf className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-red-800">Submission Failed</h3>
                  <p className="text-red-600 text-sm">{submissionError}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Activity Criteria */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-green-500" />
              Environmental Activity Criteria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Accepted Activities:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Tree planting and gardening</li>
                  <li>• Beach and park cleanups</li>
                  <li>• Recycling initiatives</li>
                  <li>• Environmental awareness campaigns</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Requirements:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Photo/video documentation</li>
                  <li>• Minimum 1 hour participation</li>
                  <li>• Measurable environmental impact</li>
                  <li>• Community or organization involvement</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-green-500/10 rounded-lg">
              <p className="text-sm text-green-600">
                <strong>Estimated Reward:</strong> {calculateEstimatedTokens()} tokens based on activity type, duration, and impact
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Activity Form */}
        <Card>
          <CardHeader>
            <CardTitle>Activity Details</CardTitle>
          </CardHeader>
          <CardContent>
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
                  {isScanning ? "Scanning..." : "Scan Project QR"}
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

              {/* Activity Details */}
              <div className="space-y-4">
                <div>
                  <Label>Activity Type *</Label>
                  <Select 
                    value={formData.activityType} 
                    onValueChange={(value) => setFormData({ ...formData, activityType: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Activity Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tree-planting">Tree Planting</SelectItem>
                      <SelectItem value="cleanup">Cleanup Activity</SelectItem>
                      <SelectItem value="recycling">Recycling Initiative</SelectItem>
                      <SelectItem value="awareness">Awareness Campaign</SelectItem>
                      <SelectItem value="conservation">Conservation Project</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Project/Event Name *</Label>
                  <Input
                    value={formData.projectName}
                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label>Organization/Group Name</Label>
                  <Input
                    placeholder="Name of organizing group or NGO"
                    value={formData.organizationName}
                    onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Duration (hours)</Label>
                    <Select 
                      value={formData.duration} 
                      onValueChange={(value) => setFormData({ ...formData, duration: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Activity Duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-2">1-2 hours</SelectItem>
                        <SelectItem value="3-4">3-4 hours</SelectItem>
                        <SelectItem value="5-8">5-8 hours</SelectItem>
                        <SelectItem value="full-day">Full Day</SelectItem>
                        <SelectItem value="multiple-days">Multiple Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Number of Participants</Label>
                    <Input
                      type="number"
                      min="1"
                      value={formData.participants}
                      onChange={(e) => setFormData({ ...formData, participants: parseInt(e.target.value) || 1 })}
                    />
                  </div>
                </div>

                <div>
                  <Label>Environmental Impact</Label>
                  <Input
                    placeholder="e.g., 50 trees planted, 20kg waste collected"
                    value={formData.impact}
                    onChange={(e) => setFormData({ ...formData, impact: e.target.value })}
                  />
                </div>

                <div>
                  <Label>Materials/Resources Used</Label>
                  <Input
                    placeholder="Tools, supplies, or resources provided"
                    value={formData.materials}
                    onChange={(e) => setFormData({ ...formData, materials: e.target.value })}
                  />
                </div>

                <div>
                  <Label>Activity Description *</Label>
                  <Textarea
                    placeholder="Describe the environmental activity and its impact..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Activity Location *
                  </Label>
                  <Input
                    placeholder="Specific location where activity took place"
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
                  Activity Photos/Videos
                </Label>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <div className="mt-2 p-4 border-2 border-dashed border-border rounded-lg text-center">
                  <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    Choose Files
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    {formData.photos.length > 0
                      ? `${formData.photos.length} files selected`
                      : "Upload photos/videos showing your environmental activity"}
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
                  "Submit Environmental Activity"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
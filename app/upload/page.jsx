"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  Camera, 
  FileText, 
  CheckCircle2, 
  X, 
  Image,
  Receipt,
  Calendar,
  MapPin,
  Clock,
  AlertCircle,
  Shield
} from "lucide-react";
import { apiClient } from '@/lib/api';

export default function UploadPage() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [activeTab, setActiveTab] = useState("photos");
  const [recentUploads, setRecentUploads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [userStats, setUserStats] = useState(null);

  const [formData, setFormData] = useState({
    description: "",
    location: "",
    date: new Date().toISOString().split('T')[0],
    donationType: "",
    category: "",
    quantity: "",
    estimatedValue: "",
    organization: ""
  });

  // Load recent uploads and user stats
  useEffect(() => {
    const loadUserData = async () => {
      try {
        setLoading(true);
        
        // Load recent uploads
        const uploadsResponse = await apiClient.get('/api/donations/recent');
        if (uploadsResponse.success) {
          setRecentUploads(uploadsResponse.data || []);
        }

        // Load user stats
        const statsResponse = await apiClient.get('/api/user/stats');
        if (statsResponse.success) {
          setUserStats(statsResponse.data);
        }

      } catch (error) {
        console.error('Error loading user data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const handleFileSelect = async (event) => {
    const files = Array.from(event.target.files);
    const newFiles = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      type: file.type.startsWith('image/') ? 'image' : 'document',
      progress: 0,
      status: 'uploading'
    }));
    
    setSelectedFiles(prev => [...prev, ...newFiles]);
    
    // Upload files to backend
    newFiles.forEach(newFile => {
      uploadFileToBackend(newFile);
    });
  };

  const uploadFileToBackend = async (fileObj) => {
    try {
      const formData = new FormData();
      formData.append('file', fileObj.file);
      formData.append('type', fileObj.type);

      const response = await apiClient.upload('/api/upload/file', formData, {
        onUploadProgress: (progressEvent) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setSelectedFiles(prev => 
            prev.map(f => f.id === fileObj.id ? { ...f, progress } : f)
          );
        }
      });

      if (response.success) {
        setSelectedFiles(prev => 
          prev.map(f => f.id === fileObj.id ? { 
            ...f, 
            progress: 100, 
            status: 'completed',
            fileId: response.data.fileId,
            url: response.data.url
          } : f)
        );
      } else {
        throw new Error(response.error);
      }
    } catch (error) {
      console.error('Upload error:', error);
      setSelectedFiles(prev => 
        prev.map(f => f.id === fileObj.id ? { ...f, status: 'error', error: error.message } : f)
      );
    }
  };

  const removeFile = (fileId) => {
    setSelectedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (selectedFiles.length === 0) {
      alert('Please select at least one file to upload');
      return;
    }

    if (selectedFiles.some(f => f.status !== 'completed')) {
      alert('Please wait for all files to finish uploading');
      return;
    }

    try {
      setSubmitting(true);

      const submissionData = {
        files: selectedFiles.map(f => ({
          fileId: f.fileId,
          type: f.type,
          filename: f.file.name
        })),
        description: formData.description,
        location: formData.location,
        date: formData.date,
        donationType: formData.donationType,
        category: formData.category,
        quantity: formData.quantity,
        estimatedValue: formData.estimatedValue,
        organization: formData.organization,
        status: 'pending_review'
      };

      const response = await apiClient.post('/api/donations/submit-proof', submissionData);

      if (response.success) {
        alert('Proof submitted successfully! Your tokens will be awarded after verification.');
        
        // Reset form
        setSelectedFiles([]);
        setFormData({
          description: "",
          location: "",
          date: new Date().toISOString().split('T')[0],
          donationType: "",
          category: "",
          quantity: "",
          estimatedValue: "",
          organization: ""
        });

        // Refresh recent uploads
        const uploadsResponse = await apiClient.get('/api/donations/recent');
        if (uploadsResponse.success) {
          setRecentUploads(uploadsResponse.data || []);
        }

      } else {
        throw new Error(response.error || 'Failed to submit proof');
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert(`Failed to submit proof: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'verified': { variant: 'default', label: 'Verified' },
      'pending_review': { variant: 'secondary', label: 'Pending' },
      'rejected': { variant: 'destructive', label: 'Rejected' },
      'needs_more_info': { variant: 'outline', label: 'More Info Needed' }
    };
    
    const config = statusConfig[status] || { variant: 'secondary', label: status };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getEstimatedTokens = () => {
    if (!formData.estimatedValue) return 0;
    const value = parseFloat(formData.estimatedValue);
    return Math.floor(value * 0.1); // 10% of estimated value as tokens
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <Camera className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Upload Proof</h1>
            <p className="text-muted-foreground">Share photos and receipts of your donations to earn tokens</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload New Proof</CardTitle>
                <CardDescription>
                  Upload photos or receipts to verify your donations and earn tokens
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="photos" className="flex items-center gap-2">
                      <Image className="w-4 h-4" />
                      Photos
                    </TabsTrigger>
                    <TabsTrigger value="receipts" className="flex items-center gap-2">
                      <Receipt className="w-4 h-4" />
                      Receipts
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="photos" className="space-y-4">
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                      <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-semibold mb-2">Upload Donation Photos</h3>
                      <p className="text-muted-foreground mb-4">
                        Take clear photos of items you're donating or volunteer activities
                      </p>
                      <Input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                        className="hidden"
                        id="photo-upload"
                      />
                      <Label htmlFor="photo-upload">
                        <Button asChild>
                          <span>Select Photos</span>
                        </Button>
                      </Label>
                    </div>
                  </TabsContent>

                  <TabsContent value="receipts" className="space-y-4">
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                      <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="font-semibold mb-2">Upload Receipts</h3>
                      <p className="text-muted-foreground mb-4">
                        Upload receipts for purchased donation items (PDF, JPG, PNG)
                      </p>
                      <Input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        multiple
                        onChange={handleFileSelect}
                        className="hidden"
                        id="receipt-upload"
                      />
                      <Label htmlFor="receipt-upload">
                        <Button asChild>
                          <span>Select Receipts</span>
                        </Button>
                      </Label>
                    </div>
                  </TabsContent>
                </Tabs>

                {/* Selected Files */}
                {selectedFiles.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <h4 className="font-semibold">Selected Files</h4>
                    {selectedFiles.map((file) => (
                      <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3 flex-1">
                          {file.type === 'image' ? (
                            <Image className="w-8 h-8 text-blue-500" />
                          ) : (
                            <FileText className="w-8 h-8 text-green-500" />
                          )}
                          <div className="flex-1">
                            <div className="font-medium text-sm">{file.file.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {file.status === 'completed' && 'Uploaded'}
                              {file.status === 'uploading' && `Uploading... ${file.progress}%`}
                              {file.status === 'error' && `Upload failed: ${file.error}`}
                            </div>
                            {file.status === 'uploading' && (
                              <Progress value={file.progress} className="h-1 mt-1" />
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {file.status === 'completed' && (
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                          )}
                          {file.status === 'error' && (
                            <AlertCircle className="w-5 h-5 text-red-500" />
                          )}
                          {file.status === 'uploading' && (
                            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(file.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Donation Details Form */}
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="location">Location *</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="location"
                          placeholder="Where did you donate?"
                          value={formData.location}
                          onChange={(e) => handleInputChange('location', e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="date">Date of Donation *</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => handleInputChange('date', e.target.value)}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select 
                        value={formData.category} 
                        onValueChange={(value) => handleInputChange('category', value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="food">Food & Groceries</SelectItem>
                          <SelectItem value="clothing">Clothing</SelectItem>
                          <SelectItem value="books">Books & Education</SelectItem>
                          <SelectItem value="medical">Medical Supplies</SelectItem>
                          <SelectItem value="environmental">Environmental</SelectItem>
                          <SelectItem value="volunteer">Volunteer Work</SelectItem>
                          <SelectItem value="monetary">Monetary Donation</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="donationType">Type of Donation *</Label>
                      <Input
                        id="donationType"
                        placeholder="e.g., Canned Food, Winter Clothes, Books"
                        value={formData.donationType}
                        onChange={(e) => handleInputChange('donationType', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        placeholder="e.g., 5 items, 10kg, 2 hours"
                        value={formData.quantity}
                        onChange={(e) => handleInputChange('quantity', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="estimatedValue">Estimated Value ($)</Label>
                      <Input
                        id="estimatedValue"
                        type="number"
                        placeholder="Approximate value"
                        value={formData.estimatedValue}
                        onChange={(e) => handleInputChange('estimatedValue', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organization">Receiving Organization</Label>
                    <Input
                      id="organization"
                      placeholder="Name of charity or organization"
                      value={formData.organization}
                      onChange={(e) => handleInputChange('organization', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what you donated, the impact it will make, and any relevant details..."
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={3}
                      required
                    />
                  </div>

                  {/* Estimated Tokens */}
                  {formData.estimatedValue && (
                    <Card className="bg-primary/5 border-primary/20">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">Estimated Token Reward:</span>
                          <Badge variant="default" className="text-lg">
                            {getEstimatedTokens()} tokens
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Based on 10% of estimated value. Final amount determined after verification.
                        </p>
                      </CardContent>
                    </Card>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={selectedFiles.length === 0 || selectedFiles.some(f => f.status !== 'completed') || submitting}
                    size="lg"
                  >
                    {submitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Submitting...
                      </>
                    ) : (
                      'Submit Proof for Verification'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Stats */}
            {userStats && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Your Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Donations:</span>
                    <Badge variant="secondary">{userStats.totalDonations || 0}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Tokens Earned:</span>
                    <Badge variant="default">{userStats.totalTokens || 0}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Pending Reviews:</span>
                    <Badge variant="outline">{userStats.pendingReviews || 0}</Badge>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Recent Uploads */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Uploads</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {loading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex items-center gap-3 p-2">
                        <div className="w-8 h-8 bg-muted rounded animate-pulse"></div>
                        <div className="flex-1 space-y-1">
                          <div className="h-3 bg-muted rounded animate-pulse w-24"></div>
                          <div className="h-2 bg-muted rounded animate-pulse w-16"></div>
                        </div>
                        <div className="h-6 bg-muted rounded animate-pulse w-16"></div>
                      </div>
                    ))}
                  </div>
                ) : recentUploads.length > 0 ? (
                  recentUploads.map((upload) => (
                    <div key={upload.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {upload.type === 'photo' ? (
                          <Image className="w-8 h-8 text-blue-500" />
                        ) : (
                          <FileText className="w-8 h-8 text-green-500" />
                        )}
                        <div>
                          <div className="font-medium text-sm">{upload.filename}</div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(upload.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      {getStatusBadge(upload.status)}
                    </div>
                  ))
                ) : (
                  <div className="text-center text-muted-foreground py-4">
                    <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No recent uploads</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Tips & Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Verification Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Clear, well-lit photos showing all items</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Receipts must show date, amount, and items</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Include location and organization details</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Multiple angles for better verification</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                  <span>Verification typically takes 24-48 hours</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['books', 'food', 'clothes', 'environment', 'education', 'healthcare']
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  quantity: {
    type: String,
    required: true
  },
  recipient: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  photos: [String],
  status: {
    type: String,
    enum: ['pending', 'verified', 'rejected', 'completed'],
    default: 'pending'
  },
  tokens: {
    type: Number,
    required: true
  },
  transactionHash: String,
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verifiedAt: Date,
  impact: {
    livesImpacted: Number,
    carbonReduced: Number, // in kg
    wasteReduced: Number   // in kg
  }
}, {
  timestamps: true
});

// Index for better queries
donationSchema.index({ user: 1, createdAt: -1 });
donationSchema.index({ category: 1, status: 1 });

export default mongoose.model('Donation', donationSchema);
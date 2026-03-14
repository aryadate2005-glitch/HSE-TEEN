const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    incidentId: {
      type: String,
      unique: true,
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    incidentType: {
      type: String,
      enum: ['near_miss', 'injury', 'property_damage', 'environmental', 'fire', 'chemical_spill', 'other'],
      required: [true, 'Incident type is required'],
    },
    dateTime: {
      type: Date,
      default: Date.now,
      required: true,
    },
    location: {
      building: { type: String, trim: true },
      floor: { type: String, trim: true },
      zone: { type: String, trim: true },
      manualAddress: { type: String, trim: true },
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      minlength: [50, 'Description must be at least 50 characters'],
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      required: [true, 'Severity is required'],
    },
    photos: [
      {
        url: String,
        publicId: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    hasInjury: {
      type: Boolean,
      default: false,
    },
    witnesses: [
      {
        name: { type: String, trim: true },
        contact: { type: String, trim: true },
      },
    ],
    status: {
      type: String,
      enum: ['draft', 'submitted', 'under_review', 'assigned', 'investigating', 'resolved', 'closed', 'rejected'],
      default: 'draft',
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    priority: {
      type: String,
      enum: ['low', 'normal', 'high', 'urgent'],
      default: 'normal',
    },
    isDraft: {
      type: Boolean,
      default: true,
    },
    supervisorReview: {
      reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
      reviewedAt: { type: Date, default: null },
      assessment: { type: String, trim: true },
      priority: { type: String, enum: ['low', 'normal', 'high', 'urgent'], default: 'normal' },
    },
    escalation: {
      isEscalated: { type: Boolean, default: false },
      escalatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
      escalatedAt: { type: Date, default: null },
      reason: { type: String, trim: true },
    },
    rejectionInfo: {
      isRejected: { type: Boolean, default: false },
      rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
      rejectedAt: { type: Date, default: null },
      reason: { type: String, trim: true },
    },
  },
  { timestamps: true }
);

// ─── Auto-generate incidentId — NO next() parameter (Mongoose v8) ─────────────
incidentSchema.pre('save', async function () {
  if (!this.incidentId) {
    const count = await mongoose.model('Incident').countDocuments();
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    this.incidentId = `HSE-${year}${month}-${String(count + 1).padStart(4, '0')}`;
  }
});

module.exports = mongoose.model('Incident', incidentSchema);
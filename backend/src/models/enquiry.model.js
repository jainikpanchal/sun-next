import mongoose from 'mongoose';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ENQUIRY_SERVICES = Object.freeze([
  'solar-panels',
  'solar-batteries',
  'smart-air-conditioning',
  'hot-water',
  'led',
  'rebate-eligibility',
]);

export const PROPERTY_TYPES = Object.freeze([
  'residential',
  'commercial',
  'other',
]);

export const ENQUIRY_STATUSES = Object.freeze([
  'new',
  'in-review',
  'contacted',
  'closed',
]);

const sanitizeSerializedEnquiry = (_doc, ret) => {
  delete ret.__v;
  return ret;
};

const eligibilityInfoSchema = new mongoose.Schema(
  {
    postcode: {
      type: String,
      trim: true,
      maxlength: [12, 'Postcode cannot exceed 12 characters'],
      default: '',
    },
    isOwnerOccupied: {
      type: Boolean,
      default: null,
    },
    currentSystem: {
      type: String,
      trim: true,
      maxlength: [200, 'Current system description cannot exceed 200 characters'],
      default: '',
    },
  },
  { _id: false }
);

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [EMAIL_REGEX, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      minlength: [6, 'Phone number must be at least 6 characters'],
      maxlength: [30, 'Phone number cannot exceed 30 characters'],
    },
    service: {
      type: String,
      required: [true, 'Service selection is required'],
      trim: true,
      lowercase: true,
      enum: {
        values: ENQUIRY_SERVICES,
        message: 'Please select a valid service',
      },
    },
    propertyType: {
      type: String,
      required: [true, 'Property type is required'],
      trim: true,
      lowercase: true,
      enum: {
        values: PROPERTY_TYPES,
        message: 'Please select a valid property type',
      },
    },
    eligibilityInfo: {
      type: eligibilityInfoSchema,
      default: () => ({}),
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
      default: '',
    },
    status: {
      type: String,
      trim: true,
      lowercase: true,
      enum: ENQUIRY_STATUSES,
      default: 'new',
    },
  },
  {
    timestamps: true,
    toJSON: { transform: sanitizeSerializedEnquiry },
    toObject: { transform: sanitizeSerializedEnquiry },
  }
);

export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);

export default Enquiry;

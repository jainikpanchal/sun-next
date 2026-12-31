import mongoose from 'mongoose';

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const sanitizeSerializedPage = (_doc, ret) => {
  delete ret.__v;
  return ret;
};

const pageSectionSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      trim: true,
      maxlength: [160, 'Section heading cannot exceed 160 characters'],
      default: '',
    },
    body: {
      type: String,
      trim: true,
      maxlength: [5000, 'Section body cannot exceed 5000 characters'],
      default: '',
    },
    items: {
      type: [
        {
          type: String,
          trim: true,
          maxlength: [300, 'Section item cannot exceed 300 characters'],
        },
      ],
      default: [],
    },
  },
  { _id: false }
);

const pageSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [100, 'Slug cannot exceed 100 characters'],
      match: [SLUG_REGEX, 'Slug must contain only lowercase letters, numbers, and hyphens'],
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [2, 'Title must be at least 2 characters'],
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    summary: {
      type: String,
      trim: true,
      maxlength: [500, 'Summary cannot exceed 500 characters'],
      default: '',
    },
    content: {
      type: String,
      trim: true,
      maxlength: [10000, 'Content cannot exceed 10000 characters'],
      default: '',
    },
    sections: {
      type: [pageSectionSchema],
      default: [],
    },
    isPublished: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { transform: sanitizeSerializedPage },
    toObject: { transform: sanitizeSerializedPage },
  }
);

export const Page = mongoose.models.Page || mongoose.model('Page', pageSchema);

export default Page;

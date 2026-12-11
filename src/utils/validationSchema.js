import { z } from "zod";

import { isDate, isValid } from "date-fns";

/**
 * Enums
 */
const addressStatusEnum = z.enum(["REGULAR", "IMPORTANT"]);
const statusEnum = z.enum(["PLANNED", "DONE", "CANCELLED"]);
const priorityEnum = z.enum(["LOW", "MEDIUM", "HIGH"]);
const blogStatusEnum = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);

const emptyToUndefined = (v) => (v === "" || v === null ? undefined : v);
const optionalNumber = z.preprocess(emptyToUndefined, z.coerce.number().positive().optional());
const optionalDate = z.preprocess(emptyToUndefined, z.coerce.date().optional());
const requiredNumber = (label) => z.coerce.number({ invalid_type_error: `${label} must be a number` }).positive(`${label} is required`);

const datePreprocess = (arg) => {
  if (!arg) return undefined;

  if (isDate(arg)) {
    return isValid(arg) ? arg : undefined;
  }

  if (typeof arg === "string") {
    const date = new Date(arg);
    return isValid(date) ? date : undefined;
  }

  return undefined;
};

const tagsPreprocess = (val) => {
  if (typeof val === "string") {
    return val
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return val;
};

/**
 * Ship image validation schema
 */
export const ShipImageSchema = z.object({
  file: z.any().optional(),
  url: z.string().url(),
  alt: z.string().optional().nullable().default(""),
  publicId: z.string().optional(),
});

/**
 * Create ship validation schema
 */
export const createShipSchema = z.object({
  shipName: z.string().trim().min(1, "Ship name is required").max(150),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes"),
  typeId: z.string().min(1, "Ship type is required"),
  imo: z.coerce
    .number({ invalid_type_error: "IMO must be a number" })
    .int()
    .min(1000000, "IMO must have 7 digits")
    .max(9999999, "IMO must have 7 digits"),
  buildYear: z.coerce
    .number({ invalid_type_error: "Build year is required" })
    .int()
    .min(1900)
    .max(new Date().getFullYear() + 1),
  price: z.coerce.number({ invalid_type_error: "Price must be a number" }).min(0).max(1_000_000_000),

  dwt: requiredNumber("DWT"),
  lengthOverall: requiredNumber("Length"),
  beam: requiredNumber("Beam"),
  draft: requiredNumber("Draft"),

  mainEngine: z.string().optional(),
  enginePower: z.string().optional(),

  netTonnage: optionalNumber,
  grossTonnage: optionalNumber,
  cruisingSpeed: optionalNumber,
  ssDueDate: optionalDate,
  ddDueDate: optionalDate,

  cargoCapacity: z.coerce.string().optional(),
  fuelType: z.coerce.string().optional(),
  currentPort: z.coerce.string().optional(),
  nextPort: z.coerce.string().optional(),

  classNotation: z.string().optional(),
  buildCountry: z.string().optional(),
  flag: z.string().optional(),
  currency: z.string().optional(),

  description: z.string().optional(),
  imagesAlt: z.record(z.string()).optional(),
  mainImageAlt: z.string().optional(),

  mainImage: z
    .instanceof(File, { message: "A main image is required." })
    .refine((f) => f.size <= 5 * 1024 * 1024, "File size should not exceed 5MB")
    .refine((f) => ["image/jpeg", "image/png", "image/webp"].includes(f.type), "Only JPG, PNG or WebP"),

  images: z.array(ShipImageSchema).optional(),
});

/**
 * Edit Ship validation schema - partial
 */
export const editShipSchema = createShipSchema.partial().extend({
  mainImage: z.union([z.instanceof(File), z.string().url("Must be a valid image URL")]).refine((value) => {
    if (typeof value === "string") return true;
    return value instanceof File && value.type.startsWith("image/");
  }, "Main image must be a valid image file or URL"),
});

/**
 * Ship type/category validation schema
 */
export const createCategorySchema = z.object({
  name: z.string().min(1, { message: "Category name is required" }),
  description: z.string().optional(),
});

/**
 * Login validation schema
 */
export const loginSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }).email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  rememberMe: z.boolean().optional(),
});

/**
 * Addressbook validation schema
 */
export const addressBookSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }).email("Invalid email address"),
  fullName: z.string().min(1, "Name is required"),
  phone_number: z.string().optional().nullable(),
  mobile_number: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  address_2: z.string().optional().nullable(),
  web_link: z.string().optional().nullable(),
  linkedin_link: z.string().optional().nullable(),
  facebook_link: z.string().optional().nullable(),
  instagram_link: z.string().optional().nullable(),
  tiktok_link: z.string().optional().nullable(),
  priority: addressStatusEnum.default("REGULAR"),
  company: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  note: z.string().optional().nullable(),
});

/**
 * Event validation schema
 */
export const eventSchema = z
  .object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
    start: z.preprocess(datePreprocess, z.date({ required_error: "Start date are required" })),
    end: z.preprocess(datePreprocess, z.date({ required_error: "End date are required" })),
    location: z.string().optional(),
    reminder: z.number().nullable().optional(),
    status: statusEnum.nullable().optional().default("PLANNED"),
    priority: priorityEnum.nullable().optional().default("MEDIUM"),
    tags: z.preprocess(tagsPreprocess, z.array(z.string()).optional()),
  })
  .refine((data) => data.start < data.end, {
    message: "Start datum must be before end date",
    path: ["start"],
  });

/**
 * Blog validation schema
 */
export const blogGallerySchema = z.object({
  file: z.any().optional(),
  url: z.string().url(),
  alt: z
    .string()
    .nullish()
    .transform((value) => value ?? ""),
  publicId: z.string().optional(),
});

export const blogSchema = z.object({
  title: z.string().trim().min(1, "Blog title is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  subTitle: z.string().trim().max(200).optional(),
  shortDescription: z.string().trim().max(300).optional(),
  content: z.string().min(1, "Blog content is required"),

  status: blogStatusEnum.nullable().optional(),

  categoryId: z.string().min(1, "Please,select blog category"),
  tags: z.array(z.string()).default([]),

  bannerImage: z
    .any()
    .optional()
    .refine((file) => !file || file instanceof File, "Invalid file")
    .refine((file) => !file || file.size <= 5_000_000, "Max file size is 5MB")
    .refine((file) => !file || ["image/jpeg", "image/png", "image/webp"].includes(file.type), "Only JPEG, PNG or WEBP images are allowed"),
  bannerImageAlt: z.string().optional(),

  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  metaKeywords: z.string().optional(),

  gallery: z.array(blogGallerySchema).optional(),
});

export const editBlogSchema = blogSchema.partial().extend({
  bannerImage: z.any().optional(),
});

/**
 * Ship type/category validation schema
 */
export const createBlogCategorySchema = z.object({
  title: z.string().min(1, { message: "Category name is required" }).max(50, { message: "Max 50 characters" }),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
});

const MAX_AVATAR_SIZE = 2 * 1024 * 1024; // 2 MB, matches multer limit on the backend
const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    newPassword: z.string().min(8, "Use at least 8 characters").max(72, "Use 72 characters or fewer"),
    confirmPassword: z.string().min(1, "Confirm your new password"),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords don't match",
  })
  .refine((d) => d.newPassword !== d.currentPassword, {
    path: ["newPassword"],
    message: "Choose a password you haven't used here before",
  });

export const requestEmailSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

export const confirmEmailSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit code"),
});

export const avatarSchema = z.object({
  avatar: z
    .any()
    .refine((files) => files?.length === 1, "Choose an image")
    .refine((files) => !files?.[0] || AVATAR_TYPES.includes(files[0].type), "Use a JPG, PNG or WebP image")
    .refine((files) => !files?.[0] || files[0].size <= MAX_AVATAR_SIZE, "Image must be 2 MB or smaller"),
});

export const freezeAccountSchema = z.object({
  password: z.string().min(1, "Enter your password to continue"),
});

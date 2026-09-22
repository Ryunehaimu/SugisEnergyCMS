import { z } from 'zod';

// ─── CMS Content Schemas ──────────────────────────────────────────────────────

const heroSchema = z.object({
  visible: z.boolean().default(true).optional(),
  title1: z.string().max(200),
  title2: z.string().max(200),
  subtitle: z.string().max(1000),
  video: z.string().max(500),
  button1: z.string().max(100).optional(),
  button1Link: z.string().max(500).optional(),
  button2: z.string().max(100).optional(),
  button2Link: z.string().max(500).optional(),
});

const missionSchema = z.object({
  visible: z.boolean().default(true).optional(),
  text: z.string().max(2000),
  button1: z.string().max(100).optional(),
  button1Link: z.string().max(500).optional(),
  button2: z.string().max(100).optional(),
  button2Link: z.string().max(500).optional(),
});

const cardSchema = z.object({
  id: z.string(),
  title: z.string().max(200),
  description: z.string().max(500),
  icon: z.string().max(50),
});

const aboutSchema = z.object({
  visible: z.boolean().default(true).optional(),
  title1: z.string().max(200),
  title2: z.string().max(200),
  description: z.string().max(2000),
  button: z.string().max(100),
  buttonLink: z.string().max(500).optional(),
  cards: z.array(cardSchema),
  image: z.string().max(500).optional(),
});

const blockSchema = z.object({
  id: z.string(),
  number: z.string().max(10),
  name: z.string().max(200),
  status: z.string().max(100),
  description: z.string().max(1000),
  details: z.string().max(500),
});

const explorationSchema = z.object({
  visible: z.boolean().default(true).optional(),
  title: z.string().max(500),
  description: z.string().max(2000),
  button: z.string().max(100),
  buttonLink: z.string().max(500).optional(),
  image: z.string().max(500).optional(),
  blocks: z.array(blockSchema),
});

const milestoneSchema = z.object({
  id: z.string(),
  year: z.string().max(10),
  subtitle: z.string().max(200),
  title: z.string().max(200),
  description: z.string().max(1000),
});

const strategySchema = z.object({
  visible: z.boolean().default(true).optional(),
  title: z.string().max(200),
  description: z.string().max(2000),
  list: z.array(z.string().max(500)),
  button: z.string().max(100),
  buttonLink: z.string().max(500).optional(),
  milestones: z.array(milestoneSchema),
});

const memberSchema = z.object({
  id: z.string(),
  name: z.string().max(200),
  title: z.string().max(200),
  description: z.string().max(1000),
  image: z.string().max(500).optional(),
});

const boardSchema = z.object({
  visible: z.boolean().default(true).optional(),
  title: z.string().max(500),
  description: z.string().max(2000),
  members: z.array(memberSchema),
});

const forewordSchema = z.object({
  visible: z.boolean().default(true).optional(),
  text: z.string().max(5000),
  profileName: z.string().max(200),
  profileTitle: z.string().max(500),
  profileImage: z.string().max(500).optional(),
  button: z.string().max(100).optional(),
  buttonLink: z.string().max(500).optional(),
  footerTitle: z.string().max(200).optional(),
  footerSubtitle: z.string().max(500).optional(),
});

const footerSchema = z.object({
  visible: z.boolean().default(true).optional(),
  description: z.string().max(1000),
  headOffice: z.string().max(500),
  contact: z.string().max(500),
  copyright: z.string().max(500),
});

// 🔒 SECURITY: Full payload schema for the CMS POST endpoint
export const cmsPayloadSchema = z.object({
  hero: heroSchema.optional(),
  mission: missionSchema.optional(),
  about: aboutSchema.optional(),
  exploration: explorationSchema.optional(),
  strategy: strategySchema.optional(),
  board: boardSchema.optional(),
  foreword: forewordSchema.optional(),
  footer: footerSchema.optional(),
});

// ─── Upload Schema ────────────────────────────────────────────────────────────

// 🔒 SECURITY: Strict file upload validation
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
export const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm'];
export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

// ─── Login Schema ─────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
});

export type CmsPayload = z.infer<typeof cmsPayloadSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

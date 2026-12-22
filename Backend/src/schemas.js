import { z } from 'zod';

export const leadSchema = z.object({
  mode: z.enum(['project', 'enquiry']).default('project'),
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.')
    .max(30),
  hasDiscord: z.enum(['Yes', 'No']).optional(),
  projectType: z.string().trim().max(120).optional().or(z.literal('')),
  budgetTier: z.string().trim().max(120).optional().or(z.literal('')),
  timeline: z.string().trim().max(80).optional().or(z.literal('')),
  referral: z.string().trim().max(160).optional().or(z.literal('')),
  description: z
    .string()
    .trim()
    .min(10, 'Please share a short summary of your project or enquiry (at least 10 characters).')
    .max(4000),
  // Hidden spam honeypot field — real users leave it empty.
  website: z.string().max(200).optional().or(z.literal('')),
});

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.').max(160),
  website: z.string().max(200).optional().or(z.literal('')),
});

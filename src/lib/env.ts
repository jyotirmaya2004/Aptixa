import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  NEXT_PUBLIC_APP_URL: z.string().url().optional().default('https://aptixa.jyotirmayabehera.com'),
  NEWSDATA_API_KEY: z.string().optional(),
  AI_API_KEY: z.string().optional(),
  ADMIN_PASSWORD: z.string().min(4).optional().default('aptixa_admin_2026'),
  GROQ_API_KEY: z.string().optional(),
  GROQ_MODEL: z.string().optional().default('llama-3.3-70b-versatile'),
  NEXT_PUBLIC_PROCTORING_ENABLED: z.string().optional().default('true'),
});

export const env = EnvSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEWSDATA_API_KEY: process.env.NEWSDATA_API_KEY,
  AI_API_KEY: process.env.AI_API_KEY || process.env.GEMINI_API_KEY,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'aptixa_admin_2026',
  GROQ_API_KEY: process.env.GROQ_API_KEY,
  GROQ_MODEL: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
  NEXT_PUBLIC_PROCTORING_ENABLED: process.env.NEXT_PUBLIC_PROCTORING_ENABLED || 'true',
});

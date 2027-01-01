import fs from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';
import type { Question } from '@/lib/schema';

export const PlacementCompanySummarySchema = z.object({
  slug: z.string(),
  name: z.string(),
  materialCount: z.number(),
  questionCount: z.number(),
  categories: z.array(z.string()),
});

export const PlacementMaterialMetaSchema = z.object({
  id: z.string(),
  company: z.string(),
  companySlug: z.string(),
  title: z.string(),
  category: z.string(),
  fileType: z.string(),
  sourceFile: z.string(),
  wordCount: z.number(),
  excerpt: z.string(),
  sectionCount: z.number(),
});

export const PlacementMaterialSchema = z.object({
  id: z.string(),
  company: z.string(),
  companySlug: z.string(),
  title: z.string(),
  category: z.string(),
  fileType: z.string(),
  sourceFile: z.string(),
  wordCount: z.number(),
  excerpt: z.string(),
  sections: z.array(z.string()),
});

export const PlacementIndexSchema = z.object({
  generatedAt: z.string(),
  totalMaterials: z.number(),
  totalQuestions: z.number(),
  companies: z.array(PlacementCompanySummarySchema),
  materials: z.array(PlacementMaterialMetaSchema),
});

export const PlacementQuestionSchema = z.object({
  id: z.string(),
  company: z.string(),
  companySlug: z.string(),
  category: z.string(),
  question: z.string(),
  options: z.array(z.string()).min(2),
  correctOption: z.number().int().min(0),
  explanation: z.string().nullable().optional(),
  source: z.string().optional(),
});

export type PlacementCompanySummary = z.infer<typeof PlacementCompanySummarySchema>;
export type PlacementMaterialMeta = z.infer<typeof PlacementMaterialMetaSchema>;
export type PlacementMaterial = z.infer<typeof PlacementMaterialSchema>;
export type PlacementIndex = z.infer<typeof PlacementIndexSchema>;
export type PlacementQuestion = z.infer<typeof PlacementQuestionSchema>;

let cachedIndex: PlacementIndex | null = null;
let cachedMaterials: PlacementMaterial[] | null = null;
let cachedQuestions: PlacementQuestion[] | null = null;

export async function getPlacementIndex(): Promise<PlacementIndex> {
  if (cachedIndex) return cachedIndex;
  try {
    const filePath = path.join(process.cwd(), 'public', 'data', 'placement_index.json');
    const raw = await fs.readFile(filePath, 'utf-8');
    cachedIndex = PlacementIndexSchema.parse(JSON.parse(raw));
    return cachedIndex;
  } catch {
    return {
      generatedAt: '',
      totalMaterials: 0,
      totalQuestions: 0,
      companies: [],
      materials: [],
    };
  }
}

export async function getPlacementMaterialsByCompany(
  companySlug: string
): Promise<PlacementMaterialMeta[]> {
  const index = await getPlacementIndex();
  const normalized = companySlug.trim().toLowerCase();
  return index.materials.filter((m) => m.companySlug === normalized);
}

export async function getPlacementMaterialById(
  id: string
): Promise<PlacementMaterial | null> {
  if (!cachedMaterials) {
    try {
      const filePath = path.join(process.cwd(), 'data', 'placement_materials.json');
      const raw = await fs.readFile(filePath, 'utf-8');
      const parsed = z.object({ materials: z.array(PlacementMaterialSchema) }).parse(JSON.parse(raw));
      cachedMaterials = parsed.materials;
    } catch {
      cachedMaterials = [];
    }
  }
  return cachedMaterials.find((m) => m.id === id) || null;
}

export async function getAllPlacementQuestions(): Promise<PlacementQuestion[]> {
  if (cachedQuestions) return cachedQuestions;
  try {
    const filePath = path.join(process.cwd(), 'data', 'placement_questions.json');
    const raw = await fs.readFile(filePath, 'utf-8');
    const parsed = z.object({ questions: z.array(PlacementQuestionSchema) }).parse(JSON.parse(raw));
    cachedQuestions = parsed.questions;
    return cachedQuestions;
  } catch {
    return [];
  }
}

export async function getPlacementQuestionsByCompany(
  companySlug: string
): Promise<PlacementQuestion[]> {
  const all = await getAllPlacementQuestions();
  const slug = companySlug.trim().toLowerCase();
  if (slug === 'all') return all;
  return all.filter((q) => q.companySlug === slug);
}

export async function getPlacementQuizQuestions(
  companySlug?: string,
  limit = 25,
  category?: string
): Promise<Question[]> {
  const all = await getAllPlacementQuestions();
  let filtered = all;

  if (companySlug && companySlug !== 'all') {
    const slug = companySlug.trim().toLowerCase();
    filtered = filtered.filter((q) => q.companySlug === slug);
  }

  if (category && category !== 'all') {
    const cat = category.trim().toLowerCase();
    filtered = filtered.filter((q) => q.category.toLowerCase() === cat);
  }

  // Fisher-Yates shuffle
  const copy = [...filtered];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }

  return copy.slice(0, limit).map((q) => ({
    id: q.id,
    category: q.company,
    topic: q.category,
    difficulty: 'Medium',
    question: q.question,
    options: q.options,
    correctOption: q.correctOption,
    explanation: q.explanation || undefined,
    source: q.source || q.company,
  }));
}

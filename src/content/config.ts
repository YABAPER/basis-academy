import { defineCollection, z } from 'astro:content';

const tutorials = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    level: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
    order: z.number(),
    estimatedTime: z.string(), // e.g., "2-3 hours"
    prerequisites: z.array(z.string()).optional(),
    learningObjectives: z.array(z.string()),
    tags: z.array(z.string()),
    labId: z.string().optional(),
    quizId: z.string().optional(),
    lastUpdated: z.string(),
    author: z.string().optional(),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    certification: z.enum(['none', 'associate', 'professional', 'specialist']).optional(),
  }),
});

const labs = defineCollection({
  type: 'data',
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    level: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
    estimatedTime: z.string(),
    prerequisites: z.array(z.string()),
    objectives: z.array(z.string()),
    environment: z.enum(['local', 'sandbox', 'cloud']),
    files: z.array(z.string()).optional(),
    steps: z.array(z.object({
      title: z.string(),
      description: z.string(),
      commands: z.array(z.string()).optional(),
      expectedOutput: z.string().optional(),
      validation: z.string().optional(),
    })),
    troubleshooting: z.array(z.object({
      issue: z.string(),
      solution: z.string(),
    })).optional(),
  }),
});

const quizzes = defineCollection({
  type: 'data',
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    level: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
    tutorialIds: z.array(z.string()),
    questions: z.array(z.object({
      id: z.string(),
      question: z.string(),
      type: z.enum(['single', 'multiple', 'true-false', 'code', 'scenario']),
      options: z.array(z.object({
        text: z.string(),
        correct: z.boolean(),
        explanation: z.string().optional(),
      })).optional(),
      correctAnswer: z.string().optional(),
      explanation: z.string(),
      points: z.number().default(1),
    })),
    passingScore: z.number().default(70),
    timeLimit: z.number().optional(), // minutes
  }),
});

export const collections = { tutorials, labs, quizzes };
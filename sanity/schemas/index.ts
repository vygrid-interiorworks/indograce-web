// sanity/schemas/index.ts
import { categorySchema } from './category';
import { projectSchema } from './project';
import { postSchema } from './post';
import { testimonialSchema } from './testimonial';
import { settingsSchema } from './settings';

export const sanitySchemas = [
  categorySchema,
  projectSchema,
  postSchema,
  testimonialSchema,
  settingsSchema,
];


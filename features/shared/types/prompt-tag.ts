import { z } from 'zod';

export type PromptTag = {
  promptId: string;
  tag: string;
};

export const PROMPT_TAG_MAX_LENGTH = 20;

export const promptTagSchema = z.string()
  .min(1, 'A tag cannot be empty')
  .max(PROMPT_TAG_MAX_LENGTH, `A tag cannot exceed ${PROMPT_TAG_MAX_LENGTH} characters`)
  // tags are lower case and hyphenated
  .transform((val) => val.trim().toLocaleLowerCase().replace(/[\s-]+/g, '-'))
  // regex to ensure alphanumeric and hyphenated
  .refine((val) => /^[a-z0-9-]+$/.test(val), 'Tags must be alphanumeric.');

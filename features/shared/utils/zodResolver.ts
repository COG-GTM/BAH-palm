import { z } from 'zod';

export function zodResolver<Values>(schema: z.ZodType) {
  return (values: Values) => {
    const parsed = schema.safeParse(values);
    if (parsed.success) {
      return {};
    }
    const results: Record<string, string> = {};
    parsed.error.issues.forEach((issue) => {
      results[issue.path.join('.')] = issue.message;
    });
    return results;
  };
}

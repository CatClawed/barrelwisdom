import { z } from 'astro/zod';
import { LanguageData } from '@app/localization/localization';

const langKeys = Object.keys(LanguageData.language_codes);
const languageFields = Object.fromEntries(
  langKeys.map((lang) => [lang, z.string().optional()]),
);

export const languageSchema = z.object(languageFields);

export const nameLinkSchema = z.object({
  id: z.coerce.string(),
  name: languageSchema,
  desc: languageSchema.optional(),
  visible: z.boolean().optional(),
});

export function indexedDescriptions(count: number = 4, strings: string[]=["desc", "char"]) {
  const fields: Record<string, ReturnType<typeof languageSchema.optional>> = {};
  for (let i = 1; i <= count; i++) {
    for (let s of strings) {
      fields[`${s}${i}`] = languageSchema.optional()
    }
  }
  return z.object(fields);
}

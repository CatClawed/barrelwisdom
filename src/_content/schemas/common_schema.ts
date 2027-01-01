import { z } from 'astro/zod';
import { LanguageData } from '@app/localization/localization';

const langKeys = Object.keys(LanguageData.language_codes);
const languageFields = Object.fromEntries(
  langKeys.map((lang) => [lang, z.string().optional()]),
);

export const languageSchema = z.object(languageFields) as z.ZodType<
  Record<string, string | undefined>
>;

export const nameLinkSchema = z.object({
  id: z.coerce.string(),
  name: languageSchema,
  desc: languageSchema.optional(),
  visible: z.boolean().optional(),
});

export type NameLink = z.infer<typeof nameLinkSchema>;

export function indexedDescriptions<const Strings extends readonly string[] = readonly ["desc", "char"]>(
  count: number = 4,
  strings: Strings = ["desc", "char"] as unknown as Strings,
) {
  type FieldName = `${Strings[number]}${number}`;
  const fields: Partial<Record<FieldName, ReturnType<typeof languageSchema.optional>>> = {};
  for (let i = 1; i <= count; i++) {
    for (const s of strings) {
      fields[`${s}${i}` as FieldName] = languageSchema.optional();
    }
  }
  return z.object(fields) as unknown as z.ZodObject<
    Record<FieldName, ReturnType<typeof languageSchema.optional>>
  >;
}

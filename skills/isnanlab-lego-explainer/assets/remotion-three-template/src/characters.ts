import {z} from 'zod';

const color = z.string().regex(/^#[0-9a-f]{6}$/i);
const hairStyle = z.enum(['sidepart', 'quiff', 'buzz', 'curly', 'bob', 'bun', 'bald']);
const top = z.enum(['formal', 'tee', 'hoodie', 'jacket', 'tie']);

const appearance = z.object({
  skin: color.optional(),
  hairStyle: hairStyle.optional(),
  hairColor: color.optional(),
  eyeColor: color.optional(),
  eyeShape: z.enum(['classic', 'round', 'narrow']).optional(),
  mouth: z.enum(['smile', 'neutral', 'happy', 'serious']).optional(),
  facialHair: z.enum(['both', 'mustache', 'goatee', 'none']).optional(),
  marks: z.boolean().optional(),
  glasses: z.boolean().optional(),
  top: top.optional(),
  topColor: color.optional(),
  accent: color.optional(),
  pantsColor: color.optional(),
  shoeColor: color.optional(),
  belt: z.boolean().optional(),
});

const character = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  name: z.string().trim().min(1),
  role: z.string().trim().min(1).optional(),
  style: z.string().trim().min(1),
  referenceImages: z.array(z.string().trim().min(1)).optional(),
  appearance: appearance.extend({skin: color, hairStyle, hairColor: color, top, topColor: color, pantsColor: color, shoeColor: color}),
});

export const characterProps = z.object({
  version: z.literal(1).optional(),
  appearance: appearance.optional(),
  characters: z.array(character).min(1).optional(),
  leadCharacterId: z.string().optional(),
}).superRefine(({characters, leadCharacterId}, context) => {
  const ids = new Set(characters?.map(({id}) => id));
  if (characters && ids.size !== characters.length) {
    context.addIssue({code: 'custom', path: ['characters'], message: 'Every character needs a unique id.'});
  }
  if (leadCharacterId && !ids.has(leadCharacterId)) {
    context.addIssue({code: 'custom', path: ['leadCharacterId'], message: 'The lead must match a character id.'});
  }
});

export type Character = z.infer<typeof character>;
export type CharacterProps = z.infer<typeof characterProps>;

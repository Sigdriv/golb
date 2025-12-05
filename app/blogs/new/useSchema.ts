import z from 'zod';

import { globalSchema } from '@schema';

export function useSchema() {
  const { createStringSchema, createFileSchema } = globalSchema();

  const schema = {
    title: createStringSchema('Tittel', 5, 100),
    content: createStringSchema('Innhold', 20, 5000),
    author: createStringSchema('Author', 3, 200),
    tags: z.array(z.string().min(1, 'Tag kan ikke være tom')).min(1, 'Velg minst én tag'),
    file: createFileSchema('Bilde'),
  };

  return { schema };
}

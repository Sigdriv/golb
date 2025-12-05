import { z } from 'zod';

import { notUndefined } from './utils';

export function globalSchema() {
  const createStringSchema = (label: string, min: number, max: number) => {
    let stringSchema = z.string({ error: `${label} er påkrevd` });

    if (max === min) {
      stringSchema = stringSchema.min(1, { message: `${label} er påkrevd` }).length(max, {
        message: `${label} må være maks ${max} karakterer`,
      });
    } else {
      stringSchema = stringSchema.max(max, {
        message: `${label} kan ikke være mer enn ${max} karakterer`,
      });
    }

    if (max !== min && min > 0) {
      stringSchema = stringSchema.min(min, {
        message: min === 1 ? `${label} er påkrevd` : `${label} må være minst ${min} karakterer`,
      });
    }

    return stringSchema;
  };

  const createFileSchema = (label: string) => {
    const fileSchema = z
      .instanceof(File, { message: `${label} er påkrevd` })
      .refine((file) => notUndefined(file), { message: `${label} er påkrevd` });

    return fileSchema;
  };

  return {
    createStringSchema,
    createFileSchema,
  };
}

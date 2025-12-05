import { get } from '@http';

import { urls } from '../urls';
import type { Author } from './types';

export async function getAuthors(): Promise<Author[]> {
  const { authors } = await get<{ authors: Author[] }>({ url: urls.authors });

  return authors;
}

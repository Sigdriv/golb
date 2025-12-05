import { get } from '@http';

import type { Tag } from './types';
import { urls } from '../urls';

export async function getTags(): Promise<Tag[]> {
  const { tags } = await get<{ tags: Tag[] }>({ url: urls.tags });

  return tags;
}

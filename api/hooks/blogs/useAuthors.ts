import type { Author } from '@api';
import { getAuthors } from '@api';
import type { TkError } from '@http';

import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '../queryKeys';

export function useAuthors() {
  const queryKey = queryKeys.getAuthors;

  return useQuery<Author[], TkError>({
    queryKey,
    queryFn: getAuthors,
  });
}

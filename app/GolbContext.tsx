import { useParams } from 'next/navigation';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState, useRef } from 'react';
import { v4 } from 'uuid';

import { useStatistics } from '@hooks';

const GolbContext = createContext<GolbContextType>({} as GolbContextType);

export function useUser() {
  return useContext(GolbContext);
}

interface GolbContextType {}

interface Props {
  children: ReactNode;
}

export function GolbProvider({ children }: Props) {
  const { id: blogId } = useParams<{ id: string }>();
  const [userId, setUserId] = useState<string>(v4());
  const prevBlogIdRef = useRef<string | undefined>();

  const { mutate } = useStatistics({
    onSuccess: ({ message }) => {
      if (message === 'updated') setUserId(v4());
    },
  });

  useEffect(() => {
    const currentBlogId = blogId;
    const previousBlogId = prevBlogIdRef.current;

    if (currentBlogId && currentBlogId !== previousBlogId)
      mutate({ blogId: currentBlogId, userId });

    return () => {
      if (currentBlogId) mutate({ blogId: currentBlogId, userId });
    };
  }, [blogId, userId]);

  useEffect(() => {
    prevBlogIdRef.current = blogId;
  }, [blogId]);

  const state: GolbContextType = {};

  return <GolbContext.Provider value={state}>{children}</GolbContext.Provider>;
}

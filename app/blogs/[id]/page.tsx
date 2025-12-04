'use client';

import { useParams } from 'next/navigation';
import React from 'react';

import { Header1, Skeleton, Text } from '@components';
import { useBlog } from '@hooks';
import { formatDatetime } from '@utils';

import { Image } from '@heroui/image';

export default function Blog() {
  const { id = '' } = useParams<{ id: string }>();

  const { data: { title, file, content, author, publishedAt } = {}, isPending } = useBlog({ id });

  return (
    <div>
      <Skeleton className={isPending ? 'mb-8' : ''} isLoading={isPending}>
        <Header1>{title || 'Blogg tittel'}</Header1>
      </Skeleton>

      <Skeleton className={isPending ? 'mb-8' : ''} isLoading={isPending}>
        <Image
          className="object-cover rounded-xl my-4 min-w-2xl min-h-2xl"
          src={`data:image/jpeg;base64,${file}`}
        />
      </Skeleton>

      <div className="flex flex-col gap-12">
        <div className={`flex flex-row ${isPending ? 'gap-12' : 'justify-between'}`}>
          <Skeleton isLoading={isPending}>
            <Text>{'Author: ' + author}</Text>
          </Skeleton>

          <Skeleton isLoading={isPending}>
            <Text>{'Published at ' + formatDatetime(publishedAt || '', 'dateWithYearShort')}</Text>
          </Skeleton>
        </div>

        <Text>{content}</Text>
      </div>
    </div>
  );
}

'use client';

import { useRouter } from 'next/navigation';

import { Card, Header1, Skeleton, Text } from '@components';
import { useBlogs } from '@hooks';
import { formatDatetime } from '@utils';

import { Image } from '@heroui/react';

import { sortBlogs } from './utils';

export default function BlogPage() {
  const router = useRouter().push;
  const { data = [], isPending } = useBlogs();

  const sortedBlogs = sortBlogs(data);

  return (
    <div>
      <Header1>Blogs</Header1>

      <Skeleton isLoading={isPending}>
        {isPending && (
          <Card header="Blog Overview" headerAlign="center" width="max-w-2xl">
            <Text>Antall blogger: {data.length}</Text>
          </Card>
        )}

        <div className="flex flex-wrap gap-6 mt-8">
          {sortedBlogs.map(({ id, title, publishedAt, file }) => (
            <div
              key={JSON.stringify({ id, title, publishedAt })}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <Card
                isPressable
                header={title}
                headerAlign="center"
                onPress={() => router(`./blogs/${id}`)}
              >
                <Image className="object-cover rounded-xl" src={`data:image/jpeg;base64,${file}`} />

                <Text>{formatDatetime(publishedAt, 'date')}</Text>
              </Card>
            </div>
          ))}
        </div>
      </Skeleton>
    </div>
  );
}

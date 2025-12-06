'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import type { DateRange } from '@components';
import { Card, Checkbox, DateRangePicker, Header1, Select, Skeleton } from '@components';
import { useBlogs } from '@hooks';
import { formatDatetime } from '@utils';

import { Chip, Image } from '@heroui/react';

import { filterBlogs, getAllTags, getMinAndMaxDate, sortBlogs } from './utils';

export default function BlogPage() {
  const router = useRouter().push;
  const { data = [], isPending } = useBlogs();

  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<DateRange>({
    start: null,
    end: null,
  });
  const [sortOnDate, setSortOnDate] = useState(true);
  const [sortOnTags, setSortOnTags] = useState(false);

  const sortedBlogs = sortBlogs({ blogs: data, sortOnDate, sortOnTags });
  const filteredBlogs = filterBlogs({
    blogs: sortedBlogs,
    tags: selectedTags,
    uploadedAtRange: dateRange,
  });

  const { minDate, maxDate } = getMinAndMaxDate(data);

  return (
    <div>
      <Header1>Blogs</Header1>

      <div className="flex flex-row gap-4 w-full justify-between">
        <Select
          label="Tags"
          options={getAllTags(data)}
          value={selectedTags}
          onChange={(value) => {
            const tags = value.split(',').filter((tag) => tag !== '');

            setSelectedTags(tags || []);
          }}
        />

        <DateRangePicker
          label="Publiseringsdato"
          maxDate={maxDate}
          minDate={minDate}
          value={dateRange}
          onChange={setDateRange}
        />

        <div className="flex flex-col w-full gap-2">
          <Checkbox
            isChecked={sortOnDate}
            label="Sortere på dato (nyeste først)"
            onChange={(value) => {
              setSortOnTags(!value);
              setSortOnDate(value);
            }}
          />

          <Checkbox
            isChecked={sortOnTags}
            label="Sortere på tags"
            onChange={(value) => {
              setSortOnDate(!value);
              setSortOnTags(value);
            }}
          />
        </div>
      </div>

      {isPending && (
        <div className="flex flex-wrap gap-6 mt-8">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <Skeleton isLoading={isPending}>
                {/* eslint-disable-next-line react/no-children-prop */}
                <Card children={null} header="Blog Overview" headerAlign="center" />
              </Skeleton>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-6 mt-8">
        {filteredBlogs.map(({ id, title, publishedAt, file, tags }) => (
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

              <div className="flex gap-4 flex-wrap mt-4 items-center justify-between">
                <div className="flex flex-row gap-2 flex-wrap">
                  {tags.map((tag) => (
                    <Chip key={tag} size="sm">
                      {tag}
                    </Chip>
                  ))}
                </div>

                <p>{formatDatetime(publishedAt, 'date')}</p>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

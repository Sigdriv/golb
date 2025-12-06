'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import type { CreateBlogInput } from '@api';
import {
  Autocomplete,
  Button,
  Card,
  Dialog,
  FileInput,
  Form,
  Select,
  TextInput,
} from '@components';
import { useAuthors, useSubmitBlog, useTags } from '@hooks';
import { checkSchemaError, getErrors } from '@schema';

import { useSchema } from './useSchema';
import { INITIAL_BLOG } from './utils';

export default function NewBlog() {
  const router = useRouter().push;

  const { schema } = useSchema();

  const { data: authors = [] } = useAuthors();
  const { data: fetchedTags = [] } = useTags();

  const { mutate, isPending } = useSubmitBlog({ onSuccess: () => router('/blogs') });

  const [newBlog, setNewBlog] = useState<CreateBlogInput>(INITIAL_BLOG);
  const [isSubmitAttempted, setIsSubmitAttempted] = useState(false);
  const [isTagDialogOpen, setIsTagDialogOpen] = useState(false);
  const [nyTag, setNyTag] = useState('');
  const [customTags, setCustomTags] = useState<string[]>([]);

  const allTags = [...fetchedTags, ...customTags.map((tag) => ({ id: tag, name: tag }))];

  const fieldError = {
    title: checkSchemaError(schema.title, newBlog.title),
    content: checkSchemaError(schema.content, newBlog.content),
    author: checkSchemaError(schema.author, newBlog.author),
    tags: checkSchemaError(schema.tags, newBlog.tags),
    file: checkSchemaError(schema.file, newBlog.file),
  };

  const errors = getErrors(fieldError);

  const handleSubmit = () => {
    setIsSubmitAttempted(true);

    if (errors.length === 0) {
      mutate({ blog: newBlog });
    }
  };

  return (
    <Card align="center" header="Ny blogg">
      <Form action="submit" onAction={handleSubmit}>
        <div className="flex flex-col gap-4 w-lg">
          <TextInput
            isRequired
            errorText={fieldError.title}
            isError={!!fieldError.title && isSubmitAttempted}
            label="Tittel"
            type="text"
            value={newBlog.title}
            onChange={(value) => setNewBlog({ ...newBlog, title: value })}
          />

          <TextInput
            isRequired
            multiline
            errorText={fieldError.content}
            isError={!!fieldError.content && isSubmitAttempted}
            label="Innhold"
            type="text"
            value={newBlog.content}
            onChange={(value) => setNewBlog({ ...newBlog, content: value })}
          />

          <Autocomplete
            isRequired
            errorText={fieldError.author}
            isError={!!fieldError.author && isSubmitAttempted}
            label="Author"
            options={authors.map((author) => ({ value: author.name, label: author.name }))}
            value={newBlog.author}
            onChange={(value) => setNewBlog({ ...newBlog, author: value || '' })}
          />

          <div className="flex flex-col gap-2">
            <Select
              isRequired
              errorText={fieldError.tags}
              isError={!!fieldError.tags && isSubmitAttempted}
              label="Tags"
              options={allTags
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((tag) => ({ value: tag.name, label: tag.name }))}
              value={newBlog.tags}
              onChange={(value) => {
                const selectedTags = value.split(',').filter((tag) => tag !== '');

                setNewBlog({ ...newBlog, tags: selectedTags });
              }}
            />

            <div className="self-end w-[calc(50%-4rem)]">
              <Button variant="bordered" onClick={() => setIsTagDialogOpen(true)}>
                Legg til ny tag
              </Button>
            </div>
          </div>

          <FileInput
            errorText={fieldError.file}
            isError={!!fieldError.file && isSubmitAttempted}
            label="Bilde"
            value={newBlog?.file}
            onChange={(value) => setNewBlog({ ...newBlog, file: value })}
          />
        </div>

        <div className="flex flex-row gap-2 w-full">
          <Button isLoading={isPending} type="submit" variant="solid">
            Opprett blogg
          </Button>
        </div>
      </Form>

      <Dialog
        header="Ny tag"
        isOpen={isTagDialogOpen}
        onClose={() => setIsTagDialogOpen(false)}
        onSubmit={() => {
          if (nyTag.trim()) {
            const upperTag = nyTag.toLocaleUpperCase();

            if (!allTags.some((tag) => tag.name === upperTag))
              setCustomTags([...customTags, upperTag]);

            setNewBlog({ ...newBlog, tags: [...newBlog.tags, upperTag] });
            setNyTag('');
          }
          setIsTagDialogOpen(false);
        }}
      >
        <TextInput label="Ny tag" type="text" value={nyTag} onChange={(value) => setNyTag(value)} />
      </Dialog>
    </Card>
  );
}

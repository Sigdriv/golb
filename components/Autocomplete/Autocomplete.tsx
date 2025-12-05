'use client';

import { useState } from 'react';

import { AutocompleteItem, Autocomplete as HeroAutocomplete } from '@heroui/react';

interface Props<T> {
  options: { label: string; value: string }[];
  value: T | undefined;
  onChange: (value: T) => void;
  isError?: boolean;
  errorText?: string;
  label: string;
  isRequired?: boolean;
}

export function Autocomplete<T extends string | number>({
  options,
  onChange,
  value,
  isError,
  errorText,
  label,
  isRequired,
}: Props<T>) {
  const [newValue, setNewValue] = useState<T>();

  return (
    <HeroAutocomplete
      allowsCustomValue
      defaultItems={options}
      errorMessage={errorText}
      isInvalid={isError}
      isRequired={isRequired}
      label={label}
      value={value}
      onFocusChange={() => onChange(newValue as T)}
      onInputChange={(value) => setNewValue(value as T)}
      onSelectionChange={(value) => onChange(value as T)}
    >
      {(option) => <AutocompleteItem key={JSON.stringify(option)}>{option.label}</AutocompleteItem>}
    </HeroAutocomplete>
  );
}

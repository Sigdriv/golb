export const onlyUnique = (data: string[] | string[][]): string[] => {
  return Array.from(new Set(data.flat().filter((item) => !!item)));
};

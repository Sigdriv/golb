interface Params {
  [key: string]: string;
}

export function getErrors(errors: Params) {
  return Object.values(errors).filter((error) => !!error);
}

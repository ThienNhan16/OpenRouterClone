type ReadonlyURLSearchParamsLike = {
  toString(): string;
};

export function createQueryString(
  current: URLSearchParams | ReadonlyURLSearchParamsLike,
  key: string,
  value: string | null
) {
  const params = new URLSearchParams(current.toString());

  if (value === null || value === "") {
    params.delete(key);
  } else {
    params.set(key, value);
  }

  return params.toString();
}

export type QueryInput = Record<string, string | string[] | undefined>;

export function withQuery(
  base: string,
  current: QueryInput,
  overrides: Record<string, string | number | boolean | undefined>,
): string {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(current)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value)) {
      value.forEach((entry) => params.append(key, entry));
    } else {
      params.append(key, value);
    }
  }

  for (const [key, value] of Object.entries(overrides)) {
    params.delete(key);
    if (value === undefined || value === "" || value === false) continue;
    params.append(key, String(value));
  }

  const query = params.toString();
  return query ? `${base}?${query}` : base;
}

export function asString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function asArray(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value.flatMap((entry) => entry.split(",")).filter(Boolean);
  if (!value) return [];
  return value.split(",").filter(Boolean);
}

export function asBool(value: string | string[] | undefined): boolean {
  const first = Array.isArray(value) ? value[0] : value;
  return first === "1" || first === "true" || first === "on";
}

export const NOTE = "ids v1";

let counter = 0;

export function nextId(prefix: string): string {
  counter += 1;
  return `${prefix}_${counter.toString(36).padStart(4, "0")}`;
}

export function resetIds(): void {
  counter = 0;
}

export function isId(value: string, prefix: string): boolean {
  return new RegExp(`^${prefix}_[0-9a-z]{4,}$`).test(value);
}

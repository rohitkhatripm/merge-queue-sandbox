export const NOTE = "queue v1";

export class WorkQueue<T> {
  private items: { item: T; priority: number }[] = [];

  push(item: T, priority = 0): void {
    this.items.push({ item, priority });
    this.items.sort((a, b) => b.priority - a.priority);
  }

  pop(): T | undefined {
    return this.items.shift()?.item;
  }

  get length(): number {
    return this.items.length;
  }
}

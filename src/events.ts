export const NOTE = "events v1";

type Handler<T> = (payload: T) => void;

export class EventBus<T> {
  private handlers = new Map<string, Handler<T>[]>();

  on(topic: string, h: Handler<T>): () => void {
    const list = this.handlers.get(topic) ?? [];
    list.push(h);
    this.handlers.set(topic, list);
    return () => this.handlers.set(topic, (this.handlers.get(topic) ?? []).filter((x) => x !== h));
  }

  emit(topic: string, payload: T): number {
    const list = this.handlers.get(topic) ?? [];
    list.forEach((h) => h(payload));
    return list.length;
  }
}

/** Private, bounded memory cache. Epochs prevent invalidated requests repopulating it. */
export class ReadCache<T> {
  private entries = new Map<string, { data?: T; expires: number; pending?: Promise<T> }>();
  private epoch = 0;
  constructor(private ttl = 60_000, private limit = 8, private now = () => Date.now()) {}
  clear() { this.epoch++; this.entries.clear(); }
  peek(key: string) { return this.entries.get(key)?.data; }
  /** Previously published durable snapshot: show now, revalidate on first read. */
  seed(key: string, data: T) {
    if (this.entries.has(key)) return;
    if (this.entries.size >= this.limit) this.entries.delete(this.entries.keys().next().value!);
    this.entries.set(key, { data, expires: 0 });
  }
  async read(key: string, load: () => Promise<T>, onFresh?: (data: T) => void, onFailure?: () => void): Promise<T> {
    let entry = this.entries.get(key);
    if (entry?.data !== undefined && entry.expires > this.now()) return entry.data;
    if (!entry) {
      if (this.entries.size >= this.limit) this.entries.delete(this.entries.keys().next().value!);
      entry = { expires: 0 }; this.entries.set(key, entry);
    }
    const epoch = this.epoch, target = entry;
    if (!target.pending) {
      const pending = Promise.resolve().then(load).then(data => {
        if (this.epoch === epoch && this.entries.get(key) === target) {
          target.data = data; target.expires = this.now() + this.ttl;
        }
        return data;
      }).finally(() => { if (target.pending === pending) target.pending = undefined; });
      target.pending = pending;
    }
    const pending = target.pending;
    if (target.data !== undefined) {
      void pending.then(data => { if (this.epoch === epoch && this.entries.get(key) === target) onFresh?.(data); }).catch(() => { onFailure?.(); });
      return target.data;
    }
    return pending.then(data => {
      if (this.epoch !== epoch || this.entries.get(key) !== target) throw new Error('Read invalidated');
      return data;
    });
  }
}



export class DefaultMap<K, V> {
  private map: Map<K, V> = new Map();
  private initial: V;

  constructor(initial: V) {
    this.initial = initial;
  }
  
  get(k: K): V {
    if (this.map.has(k)) {
      return this.map.get(k)!;
    }

    return this.initial;
  }

  set(k: K, v: V) {
    this.map.set(k, v);
  }
}



export class DefaultMap<K, V> {
  private map: Map<K, V> = new Map();
  private initial: V | (() => V);

  constructor(initial: V | (() => V)) {
    this.initial = initial;
  }
  
  get(k: K): V {
    if (this.map.has(k)) {
      return this.map.get(k)!;
    }

    if (typeof this.initial === "function") {
      this.map.set(k, (this.initial as () => V)());
    } else {
      this.map.set(k, this.initial);
    }

    return this.map.get(k)!;
  }

  set(k: K, v: V) {
    this.map.set(k, v);
  }
}

export class ArrayMap<K, V> extends Map<K, V[]> {
  /** Returns the stored array, creating an empty one for a missing key. */
  override get(key: K): V[] {
    let values = super.get(key);
    if (values === undefined) {
      values = [];
      this.set(key, values);
    }
    return values;
  }
}

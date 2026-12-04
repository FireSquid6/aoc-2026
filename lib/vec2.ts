export class Vec2 {
  constructor(public readonly x: number, public readonly y: number) {}

  add(other: Vec2): Vec2 {
    return new Vec2(this.x + other.x, this.y + other.y);
  }

  sub(other: Vec2): Vec2 {
    return new Vec2(this.x - other.x, this.y - other.y);
  }

  scale(factor: number): Vec2 {
    return new Vec2(this.x * factor, this.y * factor);
  }

  dot(other: Vec2): number {
    return this.x * other.x + this.y * other.y;
  }

  cross(other: Vec2): number {
    return this.x * other.y - this.y * other.x;
  }

  lengthSquared(): number {
    return this.dot(this);
  }

  length(): number {
    return Math.hypot(this.x, this.y);
  }

  distanceSquared(other: Vec2): number {
    return this.sub(other).lengthSquared();
  }

  distance(other: Vec2): number {
    return Math.hypot(this.x - other.x, this.y - other.y);
  }

  manhattanDistance(other: Vec2): number {
    return Math.abs(this.x - other.x) + Math.abs(this.y - other.y);
  }

  /** The zero vector normalizes to another zero vector. */
  normalize(): Vec2 {
    const length = this.length();
    return length === 0 ? new Vec2(0, 0) : new Vec2(this.x / length, this.y / length);
  }

  equals(other: Vec2): boolean {
    return this.x === other.x && this.y === other.y;
  }

  toArray(): [number, number] {
    return [this.x, this.y];
  }

  /** Use this as a Map/Set key when coordinate equality is needed. */
  toString(): string {
    return `${this.x},${this.y}`;
  }
}

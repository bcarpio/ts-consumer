// Consumes ts-shared across the repo boundary via a package subpath import.
import { add, multiply } from "ts-shared/mathx";

export function compute(x: number, y: number, z: number): number {
  return add(multiply(x, y), z);
}

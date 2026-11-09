// Second consumer module (2-file dir) with another cross-repo call.
import { add } from "ts-shared/mathx";

export function run(a: number, b: number): number {
  return add(a, b);
}

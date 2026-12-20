// Exact v64 linesOf function, extracted to break the original UI dependency cycle.
import { orderFor, maskAt, DIM_NAMES } from "./dimensions.js";
export function linesOf(address, leader = "Movement") {
  if (Array.isArray(address.lines) && address.lines.length) {
    if (address.lines.length > 6 || !address.lines.every(b => b === 0 || b === 1)) throw new Error("lines must be 1 to 6 values of 0 or 1");
    return [...address.lines];
  }
  if (!address.gate) return null;
  const dim = DIM_NAMES.includes(address.dimension) ? address.dimension : leader;
  const mask = maskAt(orderFor(dim, leader), address.gate - 1);
  const depth = Math.min(6, Math.max(1, address.depth ?? 6));
  return Array.from({ length: depth }, (_, i) => (mask >>> i) & 1);      // line 1 (bottom) first
}

// Stage 1.4 (Part 2/2) — `any` vs `unknown`
// Uncomment any `// ❌` line to see how `unknown` protects you where `any` stays silent!

// ============================================================
// 1) `any` — Turns OFF TypeScript checking (DANGEROUS!)
// ============================================================
let looseValue: any = "hello";
looseValue = 42; // Allowed: `any` accepts anything

// ⚠️ `tsc` shows ZERO error here even though `looseValue` is 42!
// If you uncomment the next line, Node will CRASH at runtime:
// console.log(looseValue.toUpperCase()); // 💥 TypeError: looseValue.toUpperCase is not a function

// ⚠️ Virus effect: `any` silently infects strictly-typed variables!
const brokenName: string = looseValue; // No TS error, even though it's actually number(42)!
console.log("1) `any` virus -> brokenName is actually a:", typeof brokenName, "| value:", brokenName);

// ============================================================
// 2) `unknown` — The Safe Mystery Box (Type-safe alternative!)
// ============================================================
let safeValue: unknown = "nazrul";
safeValue = 42; // ✅ Also accepts anything!

// ❌ Error TS18046: 'safeValue' is of type 'unknown'.
// console.log(safeValue.toUpperCase());

// ❌ Error TS2322: Type 'unknown' is not assignable to type 'string'.
// const cleanName: string = safeValue;

// ✅ You MUST check its type first before using it!
function describeValue(input: unknown): string {
  if (typeof input === "string") {
    return `String (upper): ${input.toUpperCase()}`;
  }
  if (typeof input === "number") {
    return `Number (fixed): ${input.toFixed(2)}`;
  }
  return "Other type (safely ignored)";
}

console.log("2) `unknown` safely handled:");
console.log("  ->", describeValue("nazrul"));
console.log("  ->", describeValue(99.5));
console.log("  ->", describeValue(true));

// ============================================================
// 3) Real-World Bridge: Safer JSON.parse()
//    JSON.parse returns `any` by default -> assign to `unknown` first!
// ============================================================
const rawJson = '{"name": "Nazrul"}';
const parsed: unknown = JSON.parse(rawJson);

console.log("3) Safe JSON.parse stored as `unknown` ->", describeValue(parsed));

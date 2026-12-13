// Stage 1.6 (Part 1/2) — Functions: Optional (`?`), Default (`=`), Arrows & Return Types
// Uncomment any `// ❌` line to see `npx.cmd tsc --noEmit` catch it!

// ============================================================
// 1) Required vs. Optional (`?`) vs. Default (`=`) Parameters
// ============================================================
// Optional param (`note?: string`) has type `string | undefined` inside the function.
// Default param (`taxRate = 0.1`) automatically infers `number` AND makes it optional!
function formatInvoice(
  amount: number,
  taxRate = 0.1,      // Default value -> caller may omit it
  note?: string,      // Optional -> may be omitted (`string | undefined`)
): string {
  const total = amount + amount * taxRate;
  const suffix = note !== undefined ? ` (${note})` : "";
  return `$${total.toFixed(2)}${suffix}`;
}

console.log("1a)", formatInvoice(100));                      // uses taxRate=0.1, note=undefined
console.log("1b)", formatInvoice(100, 0.2));                 // uses taxRate=0.2
console.log("1c)", formatInvoice(100, 0.15, "VIP order"));   // all 3 provided

// ❌ Error TS1016: A required parameter cannot follow an optional parameter.
// function badOrder(note?: string, amount: number) {}

// ============================================================
// 2) Arrow Functions (Same syntax, `: Type` on params, `): ReturnType` before `=>`)
// ============================================================
const calcWpm = (chars: number, minutes: number): number => {
  return Math.round(chars / 5 / minutes);
};
console.log("2) Arrow WPM:", calcWpm(250, 1));

// ============================================================
// 3) Return Type Inference vs. Explicit `: ReturnType`
// ============================================================
// TS can infer `: number` here automatically:
function addInferred(a: number, b: number) {
  return a + b;
  // return "Hello"; // Valid
}

// Explicit `: number` protects you INSIDE the function if you accidentally return wrong type!
function addStrict(a: number, b: number): number {
  return a + b;
  // return "oops"; // ❌ Caught right here! Without `: number`, TS would infer `string` silently!
}

console.log("3) Return types:", addInferred(2, 3), addStrict(4, 5));

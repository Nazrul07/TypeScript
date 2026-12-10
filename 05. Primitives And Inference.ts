// Stage 1.4 (Part 1/2) — Primitives & Type Inference
// Hover over each variable in your editor to see what TypeScript inferred!

// ============================================================
// 1) Core Primitives (always lowercase: number, string, boolean)
// ============================================================
let age: number = 24;        // ints & floats are both `number`
let price: number = 19.99;
let student: string = "Nazrul";
let isReady: boolean = true;
let bigScore: bigint = 9007199254740993n; // Like C++ __int128 / BigInt

console.log("1) Explicit primitives:", { age, price, student, isReady, bigScore });

// ============================================================
// 2) Type Inference (Just like C++ `auto`!)
//    You do NOT need to write `: number` when the value makes it obvious.
// ============================================================
let score = 100;       // Hover -> TS inferred `number`
let city = "Dhaka";    // Hover -> TS inferred `string`
let loggedIn = false;  // Hover -> TS inferred `boolean`

// ❌ Still protected! Uncomment to see TS block reassignment to a different type:
// score = "one hundred"; // Error TS2322: Type 'string' is not assignable to type 'number'.

// Notice `let` vs `const` inference:
let mutableRole = "admin";   // Hover -> inferred as `string` (can change later)
const fixedRole = "admin";   // Hover -> inferred as `"admin"` (exact literal, never changes!)
mutableRole = "editor";      // ✅ Allowed

console.log("2) Inferred:", { score, city, loggedIn, mutableRole, fixedRole });

// ============================================================
// 3) When you MUST write explicit `: Type`
// ============================================================
// Case A: Variable declared BEFORE receiving a value
let winner: string;
winner = "Nazrul";
// winner = 42; // ❌ Error TS2322

// Case B: Function parameters (required under `strict: true`!)
// Return type `: number` can be inferred, OR written explicitly as a clear contract.
function calcDiscount(total: number, percent: number): number {
  return total - (total * percent) / 100;
}

console.log("3) Explicit when needed:", winner, "| Discounted:", calcDiscount(500, 10));

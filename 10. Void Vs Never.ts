// Stage 1.6 (Part 2/2) — `void` vs `never`
// Uncomment any `// ❌` line to see `npx.cmd tsc --noEmit` catch it!

// ============================================================
// 1) `void` — Function finishes normally, returns no useful value
//    (Just like `void` in C++!)
// ============================================================
function logStatus(message: string): void {
  console.log("[LOG]", message);
  // Bare `return;` is allowed for early exit,
  // ❌ but returning a value is blocked:
  // return 123; // Error TS2322: Type 'number' is not assignable to type 'void'.
}

logStatus("Server started");

// ============================================================
// 2) `never` — Function NEVER finishes normally (always throws or loops forever)
//    (Just like `[[noreturn]]` in C++!)
// ============================================================
function crash(reason: string): never {
  throw new Error(reason);
}

// ❌ Error TS2534: A function returning 'never' cannot have a reachable end point.
// function brokenNever(flag: boolean): never {
//   if (flag) {
//     throw new Error("Boom");
//   }
//   // If flag is false, it reaches the end `}` -> NOT `never`!
// }

// ============================================================
// 3) WHY `: never` matters in real TypeScript code!
//    TS uses `: never` to know execution STOPS at `crash(...)`.
// ============================================================
function requireUsername(name: string | null): string {
  if (name === null) {
    crash("Username is missing!");
  }
  // Because `crash` returns `never`, TS knows this line is ONLY reached when `name` is `string`!
  // (Change `crash`'s return type to `void` and watch `name.toUpperCase()` turn RED!)
  return name.toUpperCase();
}

console.log("Valid user:", requireUsername("nazrul"));

try {
  requireUsername(null);
} catch (err) {
  if (err instanceof Error) {
    console.log("Caught crash safely:", err.message);
  }
}

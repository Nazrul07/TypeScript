// Stage 1.3 (Part 2/3) — The `"strict": true` Family
// Uncomment any `// ❌` line below to watch `npx.cmd tsc --noEmit` catch it!

// ============================================================
// 1) noImplicitAny — Never allow untyped parameters
// ============================================================
// ❌ Error TS7006: Parameter 'x' implicitly has an 'any' type.
// function doubleBad(x) {
//   return x * 2;
// }

// ✅ Fix: Always give parameters an explicit type
function doubleGood(x: number): number {
  return x * 2;
}
console.log("1) noImplicitAny:", doubleGood(25));

// ============================================================
// 2) strictNullChecks — Stop "Cannot read properties of null" crashes
//    Note: `string | null` means "either a string OR null"
// ============================================================
function formatUser(name: string | null): string {
  // ❌ Error TS18047: 'name' is possibly 'null'.
  // return name.toUpperCase();

  // ✅ Fix: Check for null first!
  if (name === null) {
    return "GUEST";
  }
  return name.toUpperCase();
}
console.log("2) strictNullChecks:", formatUser("nazrul"), "|", formatUser(null));

// ============================================================
// 3) useUnknownInCatchVariables — Never blindly trust `catch (err)`
// ============================================================
try {
  throw new Error("Network timeout");
} catch (err) {
  // ❌ Error TS18046: 'err' is of type 'unknown'.
  // console.log(err.message);

  // ✅ Fix: Prove `err` is an Error object first
  if (err instanceof Error) {
    console.log("3) useUnknownInCatchVariables:", err.message);
  }
}

// Stage 2.2 (Part 1/2) — Control Flow Analysis, `typeof` & Truthiness Narrowing
// Hover over the variables inside each `if` / `else` branch to watch TS narrow the type!

// ============================================================
// 1) `typeof` Narrowing + Control Flow Analysis
//    TS tracks `return` / `throw` branches automatically!
// ============================================================
function formatValue(val: string | number | boolean): string {
  if (typeof val === "string") {
    return val.trim().toUpperCase(); // Hover `val` -> `string`
  }
  if (typeof val === "number") {
    return val.toFixed(2);           // Hover `val` -> `number`
  }
  // TS eliminated `string` AND `number`, so it KNOWS `val` MUST be `boolean`!
  return val ? "YES" : "NO";         // Hover `val` -> `boolean`
}

console.log("1) typeof:", formatValue("  hi "), "|", formatValue(42.5), "|", formatValue(true));

// ============================================================
// 2) Famous JS Quirk: `typeof null === "object"`!
// ============================================================
function printNames(names: string[] | null): void {
  // ❌ `typeof names === "object"` is STILL `string[] | null` (because `typeof null === "object"` in JS!)
  // if (typeof names === "object") {
  //   console.log(names.length); // Error TS18047: 'names' is possibly 'null'.
  // }

  // ✅ Check `names !== null` (or `Array.isArray(names)`)!
  if (names !== null) {
    console.log("2) Names count:", names.length, "->", names.join(", "));
  } else {
    console.log("2) No names list provided");
  }
}

printNames(["Nazrul", "Amin"]);
printNames(null);

// ============================================================
// 3) Truthiness Narrowing (`if (value)`) & The Classic `0` / `""` Trap!
// ============================================================
function greetUser(nickname?: string): string {
  // Clean when empty string `""` should also fall back to "Guest":
  if (nickname) {
    return `Hello, ${nickname.toUpperCase()}!`; // Narrowed to `string`
  }
  return "Hello, Guest!";
}

// ⚠️ TRAP with numbers! `0` is FALSY in JavaScript!
function showScoreBuggy(score: number | undefined): string {
  if (score) {
    return `Score: ${score}`;
  }
  return "No score recorded"; // 💥 BUG: score = 0 wrongly falls in here!
}

// ✅ FIX: Check `!== undefined` explicitly whenever `0` or `""` is a VALID value!
function showScoreSafe(score: number | undefined): string {
  if (score !== undefined) {
    return `Score: ${score}`; // Narrowed to `number` — handles 0 properly!
  }
  return "No score recorded";
}

console.log("3a) Truthiness:", greetUser("naz"), "|", greetUser(""));
console.log("3b) Buggy with 0:", showScoreBuggy(0));
console.log("3c) Safe  with 0:", showScoreSafe(0));

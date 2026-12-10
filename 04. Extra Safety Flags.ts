// Stage 1.3 (Part 3/3) — Extra Safety (`noUncheckedIndexedAccess`) & Node 24 Guardrails
// Uncomment any `// ❌` line below to watch `npx.cmd tsc --noEmit` catch it!

// ============================================================
// 1) noUncheckedIndexedAccess — Catch out-of-bounds array reads!
//    Note: `string[]` means "an array of strings" (like `vector<string>` in C++)
// ============================================================
const students: string[] = ["Nazrul", "Amin"];

// With `noUncheckedIndexedAccess: true`, `students[5]` has type: `string | undefined`
const sixthStudent = students[5];

// ❌ Error TS18048: 'sixthStudent' is possibly 'undefined'.
// console.log(sixthStudent.toUpperCase());

// ✅ Fix: Check for undefined first!
if (sixthStudent !== undefined) {
  console.log("Found:", sixthStudent.toUpperCase());
} else {
  console.log("1) noUncheckedIndexedAccess: No student at index 5 (safely handled!)");
}

// ============================================================
// 2) erasableSyntaxOnly — Keep code 100% compatible with Node 24
//    Classic TS `enum` generates extra JS code (NOT erasable),
//    so Node 24 rejects it by default.
// ============================================================
// ❌ Error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
// enum Direction {
//   Up,
//   Down,
// }

// ✅ Plain JS objects work everywhere (and we'll master `as const` in Stage 2.5!)
const Direction = {
  Up: "UP",
  Down: "DOWN",
};
console.log("2) erasableSyntaxOnly: Plain object works in Node 24 ->", Direction.Up);

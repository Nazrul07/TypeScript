// Stage 1.2 (Part 1) — `node` (Runner) vs `tsc` (Type Checker)

function doubleScore(score: number): number {
  return score * 2;
}

console.log(doubleScore(50)); // ✅ Valid: prints 100

// Deliberate type bug below!
// 1. Editor shows a RED underline on "abc"
// 2. `tsc` (TypeScript Compiler) catches this and FAILS the check
// 3. `node` (Node 24) ONLY erases `: number` and STILL runs it -> prints NaN!
// console.log(doubleScore("abc"));
// console.log(process.cwd());      // Node.js API: prints current folder path
// Stage 1.5 (Part 1/2) — Arrays, `readonly` Arrays, and Tuples
// Uncomment any `// ❌` line to see `npx.cmd tsc --noEmit` catch it!

// ============================================================
// 1) Typed Arrays (`T[]` or `Array<T>` — like C++ `vector<T>`)
// ============================================================
const scores = [10, 20, 30]; // TS infers `number[]` automatically!
scores.push(40);
// scores.push("fifty"); // ❌ Error TS2345: Argument of type 'string' is not assignable to 'number'

// Empty array -> ALWAYS add an explicit type so TS knows what belongs inside!
const tasks: string[] = [];
tasks.push("Learn Arrays");
tasks.push("Learn Tuples");

// Alternative generic syntax (100% identical to `number[]`):
const prices: Array<number> = [9.99, 14.5];

console.log("1) Arrays:", { scores, tasks, prices });

// ============================================================
// 2) `readonly` Arrays (Prevents mutating the array contents!)
//    Remember: `const` only stops reassigning the variable, NOT `.push()`!
// ============================================================
const fixedDays: readonly string[] = ["Sat", "Sun", "Mon"];

// ❌ Error TS2339: Property 'push' does not exist on type 'readonly string[]'.
// fixedDays.push("Tue");

// ❌ Error TS2542: Index signature in type 'readonly string[]' only permits reading.
// fixedDays[0] = "Fri";

console.log("2) readonly Array:", fixedDays);

// ============================================================
// 3) Tuples — Fixed length & exact type per index (like C++ `std::pair` / `std::tuple`)
// ============================================================
// Slot 0 MUST be `string`, Slot 1 MUST be `number`, exact length = 2
const studentRecord: [string, number] = ["Nazrul", 24];

// ❌ Wrong order -> Error TS2322
// const badOrder: [string, number] = [24, "Nazrul"];

// ❌ Wrong length -> Error TS2322
// const tooLong: [string, number] = ["Nazrul", 24, true];

// Pro tip: combine `readonly` + tuple so even `.push()` is blocked!
const coordinates: readonly [number, number] = [23.8103, 90.4125];
// coordinates.push(999); // ❌ Blocked!

const [studentName, studentAge] = studentRecord; // Destructuring keeps exact types!
console.log("3) Tuple:", { studentName, studentAge, coordinates });

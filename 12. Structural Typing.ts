// Stage 1.7 (Part 2/2) — Structural Typing vs C++ Nominal Typing & Excess Property Checks
// Uncomment any `// ❌` line to see `npx.cmd tsc --noEmit` catch it!

interface Point {
  x: number;
  y: number;
}

interface Coordinate {
  x: number;
  y: number;
}

function printPoint(p: Point): void {
  console.log(`Point -> (${p.x}, ${p.y})`);
}

// ============================================================
// 1) Structural Typing ("Shape matters, NOT the type name!")
//    In C++, passing `Coordinate` to a `Point` function is an ERROR.
//    In TypeScript, both have `{ x: number; y: number }`, so it WORKS!
// ============================================================
const loc: Coordinate = { x: 10, y: 20 };
printPoint(loc); // ✅ Allowed!

// ============================================================
// 2) Existing variable with EXTRA properties -> Still works!
//    `point3D` has everything `Point` needs (`x` and `y`), plus `z`.
// ============================================================
const point3D = { x: 10, y: 20, z: 30 };
printPoint(point3D); // ✅ Allowed (Structural Typing)!

// ============================================================
// 3) Excess Property Check (ONLY on brand-new "fresh" object literals!)
//    Passing `{ x: 10, y: 20, z: 30 }` DIRECTLY triggers a typo guard:
// ============================================================
// ❌ Error TS2353: Object literal may only specify known properties,
//    and 'z' does not exist in type 'Point'.
// printPoint({ x: 10, y: 20, z: 30 });

// Real-world win: Catches typos on optional properties immediately!
interface UserProfile {
  name: string;
  bio?: string;
}

const okUser: UserProfile = { name: "Nazrul", bio: "CSE Grad" };
// ❌ Caught! `biio` is a typo for optional `bio`!
// const typoUser: UserProfile = { name: "Nazrul", biio: "CSE Grad" };

console.log("Profile:", okUser);

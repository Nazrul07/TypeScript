// Stage 1.7 (Part 1/2) — `type` Aliases vs `interface`
// Both give reusable names to types and are 100% ERASED before V8 runs!

// ============================================================
// 1) `type` Alias (notice the `=` sign — like C++ `using` / `typedef`)
//    Can name ANY type: primitives, unions, tuples, OR object shapes!
// ============================================================
type UserId = number;
type Point2D = readonly [number, number];

type Product = {
  readonly id: UserId;
  title: string;
  price: number;
  discount?: number;
};

// Extending a `type` using `&` (combines both shapes):
type FlashSaleProduct = Product & {
  couponCode: string;
};

const keyboard: Product = {
  id: 101,
  title: "Mechanical Keyboard",
  price: 80,
};

const deal: FlashSaleProduct = {
  id: 102,
  title: "Gaming Mouse",
  price: 50,
  couponCode: "SAVE20",
};

const originPoint: Point2D = [0, 0];

console.log("1) type aliases:", { keyboard, deal, originPoint });

// ============================================================
// 2) `interface` (NO `=` sign — like C++ `struct User { ... };`)
//    Specifically for OBJECT shapes (cannot alias a primitive or tuple!)
// ============================================================
interface User {
  readonly id: number;
  name: string;
  bio?: string;
}

// Extending an `interface` with `extends` (like C++ struct inheritance!):
interface Admin extends User {
  permissions: readonly string[];
}

function formatUser(u: User): string {
  return `#${u.id} ${u.name} (${u.bio ?? "No bio"})`;
}

const nazrul: User = { id: 1, name: "Nazrul", bio: "TS Learner" };
const leadAdmin: Admin = {
  id: 2,
  name: "Amin",
  permissions: ["manage-users", "deploy"],
};

// Notice: `Admin` extends `User`, so `formatUser(leadAdmin)` works seamlessly!
console.log("2a)", formatUser(nazrul));
console.log("2b)", formatUser(leadAdmin));

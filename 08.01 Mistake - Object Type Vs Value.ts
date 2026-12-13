// Stage 1.5 Trap — Mixing up `:` (Type) and `=` (Runtime Value) on Object Shapes

// ❌ Mistake: Putting `=` instead of `:`, and putting types where the JS value belongs:
// const product = {
//   readonly sku: string;
//   title: string;
// };

// ✅ Fix: Always separate `name : TYPE = VALUE`
const product: {
  readonly sku: string;
  title: string;
  price: number;
  discount?: number;
} = {
  sku: "TS-01",
  title: "Keyboard",
  price: 50,
};

console.log("08.01 Fixed:", product);

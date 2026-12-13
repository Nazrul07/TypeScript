// Stage 1.5 Trap — `??` Precedence with Math Operators (`-`, `+`, `*`)

const item: { price: number; discount?: number } = {
  price: 50,
};

// ❌ Mistake: `-` has higher precedence than `??`, so TS reads:
//    (item.price - item.discount) ?? 0   <-- `item.discount` is still `number | undefined`!
// const badTotal = item.price - item.discount ?? 0;

// ✅ Fix: Wrap `(item.discount ?? 0)` in parentheses so `??` runs FIRST!
const goodTotal = item.price - (item.discount ?? 0);

console.log("08.02 Fixed:", goodTotal);

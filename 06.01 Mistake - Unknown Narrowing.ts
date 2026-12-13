// Stage 1.4 Trap — `unknown` requires a `typeof` / `instanceof` guard before use

const safeValue: unknown = "Nazrul";

// ❌ Mistake: Thinking assigning `"Nazrul"` unlocks `.toUpperCase()` (also watch spelling: `unknown`, not `unknow`)
// console.log(safeValue.toUpperCase()); // Error TS18046: 'safeValue' is of type 'unknown'.

// ✅ Fix: Narrow inside an `if (typeof ...)` block first!
if (typeof safeValue === "string") {
  console.log("06.01 Fixed:", safeValue.toUpperCase());
}

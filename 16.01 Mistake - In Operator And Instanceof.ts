// Stage 2.2 Trap — `in` Operator Order, `instanceof` with Types, and Subclass Order!

type Cat = { meow: () => void };
type Dog = { bark: () => void };

// ============================================================
// Mistake 1: Using `instanceof` on a `type` / `interface`
// ============================================================
// ❌ Error TS2693: 'Cat' only refers to a type, but is being used as a value here.
//    Remember Type Erasure: `Cat` is deleted before V8 runs!
// function bad1(pet: Cat | Dog) {
//   if (pet instanceof Cat) { pet.meow(); }
// }

// ============================================================
// Mistake 2: Reversing `"property" in variable` -> `if ("pet" in Cat)`
// ============================================================
// ❌ WRONG: `"pet"` is the variable name, and `Cat` is a TypeScript type (not an object)!
// if ("pet" in Cat) { ... }

// ✅ RIGHT: `"propertyName" in variableName` ("Is 'meow' inside `pet`?")
function makeSound(pet: Cat | Dog): void {
  if ("meow" in pet) {
    pet.meow(); // Narrowed to `Cat`!
  } else {
    pet.bark(); // Narrowed to `Dog`!
  }
}

makeSound({ meow: () => console.log("1) Meow!") });
makeSound({ bark: () => console.log("1) Woof!") });

// ============================================================
// Mistake 3: Checking Parent (`Error`) BEFORE Child (`HttpError`)
// ============================================================
class HttpError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

// ❌ BUGGY ORDER: Because `HttpError extends Error`, an HttpError is ALSO an `Error`!
//    So `err instanceof Error` catches it FIRST and loses `statusCode`!
function handleBuggy(err: unknown): string {
  if (err instanceof Error) {
    return `Generic Error (lost statusCode!): ${err.message}`;
  }
  if (err instanceof HttpError) {
    return `HTTP ${err.statusCode}: ${err.message}`; // 💀 NEVER reached!
  }
  return String(err);
}

// ✅ RIGHT ORDER: Always check the MORE SPECIFIC child class FIRST!
function handleFixed(err: unknown): string {
  if (err instanceof HttpError) {
    return `HTTP ${err.statusCode}: ${err.message}`; // ✅ Catches HttpError first!
  }
  if (err instanceof Error) {
    return `Generic Error: ${err.message}`;
  }
  return String(err);
}

const notFound = new HttpError(404, "Page not found");
console.log("2a) Buggy order ->", handleBuggy(notFound));
console.log("2b) Fixed order ->", handleFixed(notFound));

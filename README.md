# TypeScript Mastery Journey

A structured, hands-on record of topics, mental models, and projects covered while mastering modern TypeScript (6.0–7.0) on Node.js 24.

> **Current Focus:** Stage 2 — Intermediate TypeScript (`Mini Task 1: Practice 2.1–2.3` before `2.4 Type Guards`)

---

## Topic Tracker & Summaries

### Stage 1: Foundations
| # | Topic | Status | Key Takeaways / Summary |
| :--- | :--- | :--- | :--- |
| 1.1 | TypeScript vs JavaScript Mental Model (Compile-Time Checker & Type Erasure) | Done | TS checks types at compile time like `g++`, then erases types before V8 runs plain JS (0 runtime cost; external JSON/API data still needs runtime checks). |
| 1.2 | Installation & Running TS (Node native type stripping vs `tsc`, `tsx`, `npm` setup) | Done | Node 24 strips types & runs `.ts` without checking them; install `typescript` locally (`-D` devDependency) and run `npx tsc --noEmit` to type-check without emitting `.js` (`tsx` is the modern runner for older Node / watch mode). |
| 1.3 | `tsconfig.json` & `strict: true` Family (TS 6+ defaults, `nodenext`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, strict flags) | Done | `tsconfig.json` locks shared project rules; `strict: true` enables `noImplicitAny`, `strictNullChecks`, and `useUnknownInCatchVariables`; `noUncheckedIndexedAccess` guards out-of-bounds array reads (`T \| undefined`); `verbatimModuleSyntax` + `erasableSyntaxOnly` enforce Node 24 compatibility. |
| 1.4 | Primitives, Type Inference & `any` vs `unknown` | Done | Lowercase primitives (`number`, `string`, `boolean`, `bigint`); TS infers local variables (`let` widens, `const` locks to literal); `any` disables checking & poisons types, while `unknown` forces `typeof`/`instanceof` narrowing before use. |
| 1.5 | Arrays, Tuples & Object Shapes (`readonly`, optional `?`) | Done | `T[]` / `readonly T[]` for lists (`const` only blocks reassigning the variable, `readonly` blocks `.push()`/`arr[i]=`), fixed-length tuples `[string, number]`, and `{ readonly id: number; opt?: string }` object shapes (`: TYPE = VALUE`). |
| 1.6 | Functions, Return Types, `void` vs `never` | Done | Optional (`?`) params are `T \| undefined` and must follow required params; default (`=`) params infer type & are never `undefined`; explicit `: ReturnType` catches bad returns inside the function; `void` returns normally with no value, while `never` never returns (throws/loops forever) and aids control-flow narrowing. |
| 1.7 | `type` Aliases vs `interface` (Structural Typing & Excess Property Checks) | Done | `type` aliases any type (`=` / `&`); `interface` describes object shapes (`extends` / declaration merging); TS uses structural ("shape") typing rather than C++ nominal typing, with Excess Property Checks catching typos on fresh object literals. |
| P1 | **Project 1:** Typed CLI Task Manager | Done | Built 4-module strictly-typed Node 24 CLI (`types.ts`, `manager.ts`, `storage.ts`, `index.ts`) with zero `any`, `unknown` JSON validation, `readonly` immutable state, and 8 passing Vitest unit tests. |

### Stage 2: Intermediate TypeScript
| # | Topic | Status | Key Takeaways / Summary |
| :--- | :--- | :--- | :--- |
| 2.1 | Union (`\|`), Intersection (`&`) & Literal Types | Done | Union `\|` ("OR") allows one of several types (requires narrowing before type-specific ops); Literal Unions lock values to exact menus (`"low" \| "high"`) with autocomplete; Intersection `&` ("AND") merges object shapes (conflicting types collapse to `never`). |
| 2.2 | Type Narrowing & Control Flow Analysis (`typeof`, `in`, `instanceof`, truthiness) | Done | `typeof` for primitives (watch `typeof null === "object"`); `!== undefined` when `0`/`""` are valid; `"prop" in obj` for plain object unions; `instanceof` for runtime classes only (check child before parent, e.g. `HttpError` before `Error`). |
| 2.3 | Discriminated Unions & Exhaustiveness Checking (`never`) | Done | Tag every union variant with a shared literal discriminant (`status` / `kind`) to block impossible states; add `default: assertNever(x)` (`value: never`) so `tsc` catches any forgotten `switch` case at compile time. |
| 2.4 | User-Defined Type Guards (`param is Type`) & Assertion Functions | Upcoming | — |
| 2.5 | `enum` vs `as const` Objects (and `--erasableSyntaxOnly`) | Upcoming | — |
| 2.6 | Classes, Access Modifiers (`public`/`private`/`protected`/`readonly`), Inheritance & `implements` | Upcoming | — |
| 2.7 | ESM Modules, `async`/`await`, Promises & Typing `fetch()` REST APIs | Upcoming | — |
| P2 | **Project 2:** Typed API Client Library | Upcoming | — |

### Stage 3: Advanced TypeScript
| # | Topic | Status | Key Takeaways / Summary |
| :--- | :--- | :--- | :--- |
| 3.1 | Generics (`<T>`) & Constraints (`extends`) | Upcoming | — |
| 3.2 | Type Operators: `keyof`, `typeof`, Indexed Access (`T[K]`) | Upcoming | — |
| 3.3 | Built-in Utility Types (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `ReturnType`, `Parameters`, `Awaited`) | Upcoming | — |
| 3.4 | `satisfies` Operator & `as const` Assertions | Upcoming | — |
| 3.5 | Mapped Types & Template Literal Types | Upcoming | — |
| 3.6 | Conditional Types & `infer` | Upcoming | — |
| 3.7 | Function Overloads, `.d.ts` Declaration Files & Module Augmentation | Upcoming | — |
| 3.8 | Branded / Nominal Types & Advanced Compiler Options | Upcoming | — |
| P3 | **Project 3:** Advanced TypeScript Developer Utility Library | Upcoming | — |

### Stage 4: Professional TypeScript Engineering & Interview Prep
| # | Topic | Status | Key Takeaways / Summary |
| :--- | :--- | :--- | :--- |
| 4.1 | Runtime Schema Validation with **Zod** | Upcoming | — |
| 4.2 | Functional Error Handling & Discriminated `Result<T, E>` Patterns | Upcoming | — |
| 4.3 | Unit Testing Strictly-Typed Code with **Vitest** | Upcoming | — |
| 4.4 | Type-Safe Forms, Architecture, Refactoring & Code Reviews | Upcoming | — |
| 4.5 | Mock Junior TypeScript Developer Interviews & Drills | Upcoming | — |

// Stage 2.1 (Part 1/2) — Union Types (`|`) & Literal Types
// Uncomment any `// ❌` line to see `npx.cmd tsc --noEmit` catch it!

// ============================================================
// 1) Union Types (`|` = "OR" — like C++ `std::variant<string, int>`)
// ============================================================
type UserId = string | number;

let accountId: UserId = 101;
accountId = "USR-101"; // ✅ Valid: either string OR number is allowed
// accountId = true;   // ❌ Error TS2322: Type 'boolean' is not assignable to type 'UserId'

// Rule of Unions: Without checking first, you can ONLY use operations valid on ALL types!
function formatId(id: UserId): string {
  // ❌ Error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
  // return id.toUpperCase();

  // ✅ Check with `typeof` first so TS knows the exact type in each branch:
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return `#${id.toFixed(0)}`;
}

console.log("1) Union:", formatId("usr-42"), "|", formatId(42));

// ============================================================
// 2) Literal Types — Using EXACT values as types!
//    (Like C++ `enum class`, but plain JS values + 100% erasable for Node 24!)
// ============================================================
type TaskStatus = "pending" | "in-progress" | "done";
type HttpStatus = 200 | 404 | 500;

let currentStatus: TaskStatus = "pending";
currentStatus = "in-progress"; // ✅ Valid (and editor gives autocomplete!)

// ❌ Typos and wrong casing are caught immediately at compile time:
// currentStatus = "Done";    // Error TS2322 (case-sensitive!)
// currentStatus = "pnding";  // Error TS2322 (typo!)

function statusMessage(code: HttpStatus): string {
  if (code === 200) return "OK";
  if (code === 404) return "Not Found";
  return "Server Error";
}

console.log("2) Literals:", currentStatus, "|", statusMessage(200), "|", statusMessage(404));

// ============================================================
// 3) Real-World Bridge to Project 1 & React Props
// ============================================================
type ButtonVariant = "primary" | "secondary" | "danger";

function renderButton(label: string, variant: ButtonVariant = "primary"): string {
  return `[${variant.toUpperCase()}] ${label}`;
}

console.log("3) UI Button:", renderButton("Delete Task", "danger"));
// console.log(renderButton("Save", "green")); // ❌ Error: "green" is not a valid ButtonVariant!

// Stage 2.2 (Part 2/2) — Object & Class Narrowing (`in` Operator & `instanceof`)
// Hover over variables inside each `if` / `else` branch to watch TS narrow the type!

// ============================================================
// 1) `in` Operator — Narrowing Unions of Plain Object Shapes
//    (`typeof` returns "object" for BOTH, so `typeof` cannot tell them apart!)
// ============================================================
type EmailNotification = {
  email: string;
  subject: string;
};

type SmsNotification = {
  phone: string;
  text: string;
};

type Notification = EmailNotification | SmsNotification;

function sendNotification(n: Notification): string {
  // ❌ Error: `n instanceof EmailNotification` does NOT work — `type` is erased at runtime!

  // ✅ `"email" in n` checks a real JS property at runtime AND narrows `n` at compile time!
  if ("email" in n) {
    // Hover `n` -> narrowed to `EmailNotification`
    return `Email -> ${n.email} | Subject: ${n.subject}`;
  }

  // TS eliminated `EmailNotification`, so `n` MUST be `SmsNotification`!
  return `SMS -> ${n.phone} | Text: ${n.text}`;
}

console.log("1a)", sendNotification({ email: "nazrul@dev.io", subject: "Welcome!" }));
console.log("1b)", sendNotification({ phone: "+8801700000000", text: "OTP: 4821" }));

// ============================================================
// 2) `instanceof` — Narrowing Runtime Class Instances (`Date`, `Error`, custom classes)
//    (Like C++ `dynamic_cast` — checks the JS prototype chain at runtime!)
// ============================================================
function formatDateInput(input: Date | string): string {
  if (input instanceof Date) {
    // Hover `input` -> narrowed to `Date`
    return input.toISOString().slice(0, 10);
  }
  // Hover `input` -> narrowed to `string`
  return input.trim();
}

console.log("2a) Date  ->", formatDateInput(new Date("2026-12-27T10:00:00Z")));
console.log("2b) String ->", formatDateInput("  2026-12-27  "));

// Real-world custom Error class (bridging to Vanilla JS Phase 2!)
class HttpError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

function handleFailure(err: unknown): string {
  if (err instanceof HttpError) {
    return `HTTP ${err.statusCode}: ${err.message}`; // Narrowed to `HttpError`!
  }
  if (err instanceof Error) {
    return `Error: ${err.message}`;                  // Narrowed to `Error`!
  }
  return `Unknown failure: ${String(err)}`;
}

console.log("3a)", handleFailure(new HttpError(404, "User not found")));
console.log("3b)", handleFailure(new Error("Disk full")));
console.log("3c)", handleFailure("raw string crash"));

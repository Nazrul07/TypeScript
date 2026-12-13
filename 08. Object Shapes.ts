// Stage 1.5 (Part 2/2) — Object Shapes (`readonly` & Optional `?` Properties)
// Uncomment any `// ❌` line to watch `npx.cmd tsc --noEmit` catch it!

// ============================================================
// 1) Object Shape with Required, `readonly`, and Optional (`?`) fields
// ============================================================
const user: {
  readonly id: number; // Cannot be overwritten after creation
  name: string;        // Required
  nickname?: string;   // Optional (may be omitted!)
} = {
  id: 101,
  name: "Nazrul",
};

// ✅ Normal required property can be updated
user.name = "Nazrul Islam";

// ❌ Error TS2540: Cannot assign to 'id' because it is a read-only property.
// user.id = 999;

// ❌ Error TS2339: Property 'nmae' does not exist (catches typos immediately!)
// console.log(user.nmae);

// ============================================================
// 2) Safely reading an optional (`?`) property
//    When reading `user.nickname`, TS treats it as `string | undefined`
// ============================================================
// ❌ Error TS18048: 'user.nickname' is possibly 'undefined'.
// console.log(user.nickname.toUpperCase());

// ✅ Safe Way A: `if` check
if (user.nickname !== undefined) {
  console.log("Nickname:", user.nickname.toUpperCase());
} else {
  console.log("1) No nickname provided for", user.name);
}

// ✅ Safe Way B: `??` (Nullish Coalescing from Vanilla JS!)
const label = user.nickname ?? "No nickname";
console.log("2) Label with ??:", label);

// ============================================================
// 3) Object Shapes in Function Parameters
// ============================================================
function formatProfile(profile: {
  readonly id: number;
  name: string;
  bio?: string;
}): string {
  const bioText = profile.bio ?? "No bio yet";
  return `#${profile.id} ${profile.name} — ${bioText}`;
}

console.log("3a)", formatProfile({ id: 1, name: "Nazrul" }));
console.log("3b)", formatProfile({ id: 2, name: "Amin", bio: "Full-Stack Dev" }));

// ❌ Missing required property `name` -> Error TS2345
// formatProfile({ id: 3 });

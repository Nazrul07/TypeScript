// Stage 2.1 (Part 2/2) — Intersection Types (`&`)
// Uncomment any `// ❌` line to see `npx.cmd tsc --noEmit` catch it!

// ============================================================
// 1) Combining Reusable Building Blocks with `&` ("BOTH / AND")
//    (Like C++ multiple struct inheritance, with zero runtime overhead!)
// ============================================================
type WithId = {
  readonly id: number;
};

type WithTimestamps = {
  readonly createdAt: string;
  updatedAt: string;
};

// `TaskRecord` MUST have every field from `WithId` AND `WithTimestamps` AND `{ title; completed }`!
type TaskRecord = WithId &
  WithTimestamps & {
    title: string;
    completed: boolean;
  };

const record: TaskRecord = {
  id: 1,
  createdAt: "2026-12-26T00:00:00Z",
  updatedAt: "2026-12-26T00:00:00Z",
  title: "Master Intersection Types",
  completed: false,
};

// ❌ Missing `updatedAt` -> Error TS2741: Property 'updatedAt' is missing!
// const incomplete: TaskRecord = {
//   id: 2,
//   createdAt: "2026-12-26T00:00:00Z",
//   title: "Broken",
//   completed: false,
// };

console.log("1) Combined TaskRecord:", record);

// ============================================================
// 2) Function Requiring BOTH Capabilities via `&`
// ============================================================
type Draggable = { drag: () => void };
type Resizable = { resize: (width: number, height: number) => void };
type UIWidget = Draggable & Resizable;

const panel: UIWidget = {
  drag() {
    console.log("  -> Dragging panel...");
  },
  resize(w, h) {
    console.log(`  -> Resized panel to ${w}x${h}`);
  },
};

console.log("2) UIWidget actions:");
panel.drag();
panel.resize(800, 600);

// ============================================================
// 3) Trap: Impossible Intersection -> `never`!
//    Hover over `Impossible` and `ConflictingId["id"]` in your editor!
// ============================================================
type Impossible = string & number; // Hover -> `never`! (Nothing can be both string AND number)

type A = { id: number; name: string };
type B = { id: string; role: string };
type Conflicting = A & B; // `id` becomes `number & string` -> `never`!

// ❌ Cannot assign ANYTHING to `id` because `id` has type `never`:
// const broken: Conflicting = { id: 1, name: "Nazrul", role: "admin" };
console.log("3) Remember: `string & number` collapses to `never`!");

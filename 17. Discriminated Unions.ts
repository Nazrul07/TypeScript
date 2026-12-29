// Stage 2.3 (Part 1/2) — Discriminated Unions ("Make Impossible States Impossible")
// Hover over `state` or `shape` inside each `case` branch to see instant narrowing!

// ============================================================
// 1) Example A: Real-World API Request State (Loading / Success / Error)
//    Shared discriminant (tag) property: `status`
// ============================================================
type LoadingState = {
  status: "loading";
};

type SuccessState = {
  status: "success";
  data: string;
};

type ErrorState = {
  status: "error";
  message: string;
};

type ApiState = LoadingState | SuccessState | ErrorState;

function renderApiState(state: ApiState): string {
  switch (state.status) {
    case "loading":
      // Hover `state` -> `LoadingState` (no `data`, no `message`)
      return "⏳ Loading data...";
    case "success":
      // Hover `state` -> `SuccessState` (`state.data` is guaranteed `string`, NOT undefined!)
      return `✅ Loaded: ${state.data}`;
    case "error":
      // Hover `state` -> `ErrorState` (`state.message` is guaranteed `string`!)
      return `❌ Error: ${state.message}`;
  }
}

console.log("1a)", renderApiState({ status: "loading" }));
console.log("1b)", renderApiState({ status: "success", data: "GitHub profile loaded" }));
console.log("1c)", renderApiState({ status: "error", message: "404 Not Found" }));

// ❌ Impossible state blocked at compile time!
// const impossible: ApiState = { status: "loading", data: "oops", message: "fail" };

// ============================================================
// 2) Example B: Geometry Shapes (Classic C++ Tagged Union Equivalent!)
//    Shared discriminant (tag) property: `kind`
// ============================================================
type Circle = {
  kind: "circle";
  radius: number;
};

type Rectangle = {
  kind: "rectangle";
  width: number;
  height: number;
};

type Shape = Circle | Rectangle;

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "rectangle":
      return shape.width * shape.height;
  }
}

console.log("2a) Circle area:", getArea({ kind: "circle", radius: 5 }).toFixed(2));
console.log("2b) Rectangle area:", getArea({ kind: "rectangle", width: 4, height: 6 }));

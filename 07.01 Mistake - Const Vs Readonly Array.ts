// Stage 1.5 Trap — `const` does NOT stop modifying array elements!

const nums = [10, 20];
nums[0] = 99;  // ✅ Still allowed under `const`!
nums.push(30); // ✅ Still allowed under `const`!
// nums = [1, 2]; // ❌ ONLY reassigning the whole variable is blocked by `const`

// ✅ Fix: Use `readonly` to stop element edits and `.push()`
const lockedNums: readonly number[] = [10, 20];
// lockedNums[0] = 99;  // ❌ Blocked by tsc!
// lockedNums.push(30); // ❌ Blocked by tsc!

console.log("07.01 Fixed:", { nums, lockedNums });

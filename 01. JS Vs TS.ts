/*
For JavaScript,

function addBonus(score, bonus) {
   return score + bonus; 
}

console.log(addBonus(100, 50));         // 150
console.log(addBonus("100", 50));       // "10050"  <-- Silent bug! No error at all!

In Js, if "100" accidentally comes from an <input> box as a string, JS silently glues "100" + 50 into "10050".
We only notice the bug when a user complains.
*/

// TypeSccript solves it for JS 
function addBonus(score: number, bonus: number): number {
    return score + bonus;
}

console.log(addBonus(100, 50));
// console.log(addBonus("100", 50));    -> Instant error in editor before the code ever runs!

// In TypeScript, the type comes after a colon (:) like score: number.

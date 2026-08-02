const deeplyNested = [1, [2, 3, [4, 5, [6, 7]]]];
const words = ["hello world", "javascript rocks", "flat map fun"];

console.log("Default flat:", deeplyNested.flat());

const completelyFlat = deeplyNested.flat(Infinity);
console.log("Infinity flat:", completelyFlat);

const parsedWords = words.flatMap((word) => word.split(/\s+/));
console.log("Flat mapped words:", parsedWords);

// let a;
// let b;
// const c = 0;

// const d = 4;

// const e = {
//   number: 5,
//   letter: "e",
// };
// const f = {
//   number: 6,
//   letter: "f",
// };

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
// console.log(f);

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const mappedArr = arr.map((num) => num - 1);

const filteredArr = arr.filter((num) => num > 0 && num < 5);

const reducedValue = arr.reduce((sum, num) => sum + num, 0);

console.log(mappedArr);
console.log(filteredArr);
console.log(reducedValue);

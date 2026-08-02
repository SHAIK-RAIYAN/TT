//  VAR
function demo1() {
  if (true) {
    var x = 10;
  }
  console.log(x);
}
demo1();

console.log(y);
var y = 5;
console.log(y);

var y = 10; // -> no error when redeclaring variable
console.log(y);

console.log("--------------------------------------------------");

// LET
function demo2() {
  if (true) {
    let x = 10;
  }
  //   console.log(x); //--> ReferenceError: x is not defined
}
demo2();

let count = 0;
count += 1;
// let count = 2; // --> SyntaxError: Identifier 'count' has already been declared

console.log("--------------------------------------------------");

// CONST
const pi = 3.14159;
// pi = 3.14; // -->TypeError: Assignment to constant variable.

const user = { name: "sam" };
user.name = "alex";

// user = {}; // --> TypeError: Assignment to constant variable.

console.log(user);

console.log("--------------------------------------------------");
// Copy by value and Copy by reference

let a = 10;
let b = a;
b = 20;
console.log(`a : ${a} , b : ${b}`); // copy by value

let obj1 = { score: 10 };
let obj2 = obj1;
obj2.score = 200;

console.log("obj1 : ", obj1, " obj2 : ", obj2); // copy by reference

console.log("--------------------------------------------------");

console.log(true && false);
console.log(true || false);
console.log(!true);

console.log(0 && "hello");
console.log("hi" && "bye");
console.log(null && expensiveCall());

console.log(0 || "default");
console.log("" || null || "ok");
console.log(false || 0 || "");

const isLoggedIn = true;
isLoggedIn && console.log("welcome back!");

const isAdmin = false;
isAdmin && console.log("Admin Panel Unlocked");

console.log("--------------------------------------------------");

outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j == 1) continue;
    if (i == 2) break outer;
    console.log(i, j);
  }
}

function findmatch(matrix, target) {
  for (const row of matrix) {
    for (const cell of row) {
      if (cell === target) return true;
    }
  }

  return false;
}

console.log(
  findmatch(
    [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ],
    5,
  ),
);

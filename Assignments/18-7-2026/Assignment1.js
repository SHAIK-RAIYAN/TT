const userArray = [
  ["neha", "abc123"],
  ["ravi", "qwerty"],
  ["sara", "hunter2"],
];

// // Assign-1 --------------------------------------------------
// // 1.
// const user = { username: "arjun", password: "pass123" };

// // 2.
// function createUser(username, password) {
//   const obj = {
//     username,
//     password,
//     login(input) {
//       if (input === this.password) {
//         console.log("Login successfull!");
//       } else {
//         console.log("Wrong password! enter correct password.");
//       }
//     },
//   };
//   return obj;
// }

// const userObjList1 = userArray.map((user) => createUser(user[0], user[1]));
// // console.log(userObjList1);

// // 3.

// function User(username, password) {
//   this.username = username;
//   this.password = password;
// }

// User.prototype.login = function (input) {
//   if (input === this.password) {
//     console.log("Login successfull!");
//   } else {
//     console.log("Wrong password! enter correct password.");
//   }
// };

// const userObjList2 = userArray.map((user) => {
//   return new User(user[0], user[1]);
// });
// console.log(userObjList2);
// console.log(Object.getPrototypeOf(userObjList2[0]) === User.prototype);

// 4.
class User {
  constructor(username, password) {
    this.username = username;
    this.password = password;
  }
  isValidUsername(name) {
    if (name.length >= 4) {
      return true;
    }
    return false;
  }
}

const userObjList3 = userArray.map(([username, password]) => {
  return new User(username, password);
});
console.log(userObjList3[0].isValidUsername("abc"));
console.log(userObjList3[0].isValidUsername("abcd"));

// 5.
try {
  User("test", "1234");
} catch (error) {
  console.log(error.message);
}

// 6. ---> Theory of understanding of prototype
/* Log all 4 approaches. For each, write one line explaining when you would use it, plus one extra line explaining
why factory-created users each get their own separate copy of login in memory, while constructor-function
and class-created users all share one copy via the prototype */


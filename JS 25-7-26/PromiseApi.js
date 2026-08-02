// Promise.all() -- waits for all
// Promise.allSettled() -- waits for all
// Promise.any();
// Promise.race();

// const a = Promise.resolve("a");
// const b = Promise.reject("b");
// const c = Promise.resolve("c");

// Promise.allSettled([a, b, c])
//   .then((ans) => {
//     console.log(ans);
//     return 1;
//   })
//   .then((number) => {
//     console.log(number);
//     return number + 1;
//   })
//   .then((number) => {
//     console.log(number);
//   })
//   .catch((err) => {
//     console.log("catched error  ", err);
//   });

// Generator
// function* numbers() {
//   yield "sakhg";
//   yield "sajvbgf";
//   yield "uevgyc";
// }

// const it = numbers();

// console.log(it.next());
// console.log(it.next());
// console.log(it.next());
// console.log(it.next());

// if (true) {
//   console.log(1);
// }
// if (false) {
//   console.log(2);
// }

const fruit1 = Promise.resolve("Apple");
const fruit2 = Promise.resolve("Banana");
const fruit3 = Promise.resolve("Orange");

Promise.all([fruit1, fruit2, fruit3])
  .then((result) => {
    console.log("Promise.all", result);
  })
  .then(() => {
    console.log("2nd Callback");
    return "All Promises Completed";
  })
  .then((message) => {
    console.log("3d Callback ", message);
  })
  .catch((err) => {
    console.log("error", err);
  });

Promise.allSettled([fruit1, fruit2, fruit3])
  .then((result) => {
    console.log("Promise.allSettled", result);
    return result;
  })
  .then(() => {
    console.log("2. all settle");
    return "allSettled Completed";
  })
  .then((msg) => {
    console.log("3. Callback", msg);
  });

const fast = new Promise((resolve) => setTimeout(() => resolve("Fast"), 1000));

const slow = new Promise((resolve) => setTimeout(() => resolve("Slow"), 5000));

Promise.race([fast, slow])
  .then((msg) => {
    console.log("Callback 1", msg);
    return "Race Completed fast always wins bro";
  })
  .then((finalMsg) => {
    console.log("msg :  ", finalMsg);
  })
  .catch((err) => {
    console.log("error ", err.message);
  });

const fail1 = new Promise((resolve, reject) =>
  setTimeout(() => resolve("1 Success"), 1000),
);

const fail2 = new Promise((resolve, reject) =>
  setTimeout(() => reject("2 Failed"), 2000),
);

const success = new Promise((resolve) =>
  setTimeout(() => resolve("3 Success"), 3000),
);

Promise.any([fail1, fail2, success])
  .then((msg) => {
    console.log(" Callback", msg);
    return "Request Completed";
  })
  .then((finalMsg) => {
    console.log("2 Callback", finalMsg);
  })
  .catch((err) => {
    console.log("Promise.any Error", err);
  });

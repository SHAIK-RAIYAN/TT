const mirror1 = new Promise((_, reject) =>
  setTimeout(() => reject("Mirror 1 down"), 200),
);
const mirror2 = new Promise((resolve) =>
  setTimeout(() => resolve("Mirror 2 OK"), 800),
);
const mirror3 = new Promise((_, reject) =>
  setTimeout(() => reject("Mirror 3 down"), 400),
);

Promise.race([mirror1, mirror2, mirror3])
  .then(console.log)
  .catch((err) => console.error("Race rejected:", err));

Promise.any([mirror1, mirror2, mirror3])
  .then((result) => console.log("Any resolved:", result))
  .catch(console.error);

const fail1 = new Promise((_, reject) =>
  setTimeout(() => reject("Fail 1"), 200),
);
const fail2 = new Promise((_, reject) =>
  setTimeout(() => reject("Fail 2"), 300),
);
const fail3 = new Promise((_, reject) =>
  setTimeout(() => reject("Fail 3"), 400),
);
const fail4 = new Promise((_, reject) =>
  setTimeout(() => reject("Fail 4"), 500),
);

async function testAllFail() {
  try {
    await Promise.any([fail1, fail2, fail3, fail4]);
  } catch (error) {
    console.error("Caught error type:", error.name);
  }
}

testAllFail();

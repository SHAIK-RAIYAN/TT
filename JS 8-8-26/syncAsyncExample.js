const fs = require("fs");

// sync
const syncRes = fs.readFileSync("./file.txt", { encoding: "utf-8" });
console.log(syncRes);

// async
const asyncRes = fs.readFile(
  "./file.txt",
  { encoding: "utf-8" },
  (error, data) => {
    if (error) {
      console.log(error);
      return;
    }

    console.log(data);
  },
);

console.log("hello");

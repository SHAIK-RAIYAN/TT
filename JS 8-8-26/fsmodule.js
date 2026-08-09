const fs = require("fs");

const data = "This is the data. important data. How are you beta.";

fs.mkdirSync("Log Folder", { recursive: true });

fs.writeFile("./Log Folder/logs.md", data, { encoding: "utf-8" }, (error) => {
  error && console.log(error);
});

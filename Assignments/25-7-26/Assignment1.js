// predict the output then run and understand

console.log("A. Station Master starts duty");

setTimeout(() => console.log("B. Late train arrives"), 0);

const announce = setInterval(() => {
  console.log("C. Repeated announcement");
}, 100);

Promise.resolve()
  .then(() => console.log("D. Microtask 1"))
  .then(() => console.log("E. Microtask 2"));

setTimeout(() => {
  console.log("F. Clearing announcements");
  clearInterval(announce);
}, 250);

console.log("G. Station Master ends duty");

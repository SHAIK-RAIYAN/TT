// This code is BUGGY on purpose. It looks like it chains correctly,
// but Station 2 does NOT actually wait for Station 1's delayed work.
function stationOneWork() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("n Parcel sorted at Station 1"), 1500);
  });
}

function stationTwoWork(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`n Station 2 processed: ${data}`), 500);
  });
}

function runPipeline() {
  return Promise.resolve("n Parcel dispatched")
    .then((data) => {
      console.log("Step 1:", data);
      stationOneWork(); // BUG: result is never returned or awaited
    })
    .then((data) => {
      console.log("Step 2:", data); // logs "undefined" instead of Station 1's result
      return stationTwoWork(data);
    })
    .then((finalData) => {
      console.log("Step 3:", finalData);
    });
}
runPipeline();

function checkStation(name, willFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (willFail) reject(new Error(`${name} is OFFLINE`));
      else resolve(`${name} is OK`);
    }, Math.random() * 1000);
  });
}

const stations = [
  checkStation("Chennai", false),
  checkStation("Bangalore", true),
  checkStation("Vijayawada", false),
  checkStation("Nellore", true),
];

Promise.all(stations)
  .then(console.log)
  .catch((err) => console.error("Promise.all failure:", err.message));

Promise.allSettled(stations).then((results) => {
  const summary = {
    okCount: 0,
    failedCount: 0,
    failedStations: [],
  };

  results.forEach((result) => {
    if (result.status === "fulfilled") {
      summary.okCount++;
    } else {
      summary.failedCount++;
      summary.failedStations.push(result.reason.message);
    }
  });

  console.log(summary);
});

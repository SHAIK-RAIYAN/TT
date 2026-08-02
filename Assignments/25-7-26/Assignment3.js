// Timeout Race
function unreliableServer(delayMs, label) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Response from ${label}`), delayMs);
  });
}

function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Timeout")), ms);
  });
  return Promise.race([promise, timeout]);
}

withTimeout(unreliableServer(3000, "Server A"), 1000)
  .then(console.log)
  .catch((err) => console.error(err.message));

withTimeout(unreliableServer(500, "Server B"), 1000)
  .then(console.log)
  .catch((err) => console.error(err.message));

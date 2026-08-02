function startPolling() {
  setInterval(() => {
    console.log("something"); // keeps "this" scole alive forever
  }, 1000);
}

startPolling();

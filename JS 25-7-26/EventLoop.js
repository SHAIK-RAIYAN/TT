console.log("Customer Entered the restaurent");

Promise.resolve()
  .then(() => {
    setTimeout(() => {
      console.log("Customer ordered pizza");
    }, 1000);
  })
  .then(() => {
    setTimeout(() => {
      console.log("Chef picked the order");
    }, 2000);
  })
  .then(() => {
    setTimeout(() => {
      console.log("Chef prepared the Pizza");
    }, 2000);

    // throw new Error("hehehehe");
  })
  .catch((error) => {
    console.dir(error);
  });

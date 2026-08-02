const emptyQueue = [];
const ticketPrices = [120, 85, 300, 60];

console.log(
  "every():",
  emptyQueue.every((price) => price > 0),
);
console.log(
  "some():",
  emptyQueue.some((price) => price > 0),
);

ticketPrices.some((price) => {
  console.log("Checking some():", price);
  return price > 200;
});

ticketPrices.every((price) => {
  console.log("Checking every():", price);
  return price < 200;
});

const expensiveTicket = ticketPrices.find((price) => price > 250);
console.log("Expensive Ticket:", expensiveTicket);

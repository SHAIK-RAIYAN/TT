//  Function declaration -- fully hoisted
printSomethingD();
// printSomethingE();
function printSomethingD() {
  console.log("Something from A declaration");
}

// // function expression - not hoisted

// let printSomethingE = function () {
//   console.log("Something from  f expression");
// };

// // arrow function -- compressed way of wrting a func

// const arrowFunc = () => {
//   console.log("Something from arrow function");
// };

// // printSomethingD();
// printSomethingE();
// arrowFunc();

// --------------------------------------------------
// Restaurant

// 1. list items
// 2.get order
// 3.transfer items to chef
// 4.chef will prepare - check availabolity
// 5. manager generates the bill

let items = [
  {
    name: "butter chicken",
    cost: 100,
  },
  {
    name: "naan",
    cost: 200,
  },
  {
    name: "biryani",
    cost: 120,
  },
  {
    name: "pizza",
    cost: 400,
  },
];

console.log("Menu  : ", items);

const myOrder = [items[0], items[1]];

waiterAcceptOrder(myOrder);
chefCooks(myOrder);

function waiterAcceptOrder(MyOrder) {
  console.log("---- waiter -------------");
  console.log("Waiter accepted the order : ");
  myOrder.forEach((order) => console.log(order));
  console.log("---------------------------");
}

function chefCooks(order) {
  console.log("------ Chef Cooked the order");
  order.forEach((o) => console.log(`Cooked ${o.name} --- DONE`));
  console.log("---------------------------");
}

function casherBills(order) {
  console.log("----- cashier -----");
  const totalCost = billTheOrder(order);
}

function billTheOrder(order) {
    
}

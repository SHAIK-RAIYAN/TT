const orders = [
  { id: 1, amount: 250, status: "paid" },
  { id: 2, amount: 400, status: "pending" },
  { id: 3, amount: 150, status: "paid" },
];

function myMap(arr, fn) {
  return arr.reduce((acc, curr, index, array) => {
    acc.push(fn(curr, index, array));
    return acc;
  }, []);
}

function myFilter(arr, fn) {
  return arr.reduce((acc, curr, index, array) => {
    if (fn(curr, index, array)) {
      acc.push(curr);
    }
    return acc;
  }, []);
}

const paidOrders = myFilter(orders, (o) => o.status === "paid");
const amounts = myMap(paidOrders, (o) => o.amount);
const totalRevenue = amounts.reduce((sum, val) => sum + val, 0);

console.log("Total Revenue:", totalRevenue);

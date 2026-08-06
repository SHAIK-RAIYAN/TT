const addItem = (cart, item) => [...cart, item];
const removeItem = (cart, itemId) => cart.filter((item) => item.id !== itemId);
const updateQuantity = (cart, itemId, quantity) =>
  cart.map((item) => {
    if (item.id === itemId) {
      return { ...item, quantity };
    }
    return item;
  });

let testCart = [];
testCart = addItem(testCart, { id: 1, quantity: 1 });
// --------------------------------------------------

const pipe = (productName) => {
  const formattedString = productName.trim().toLowerCase();
  const capitalizedString =
    formattedString.charAt(0).toUpperCase() + formattedString.slice(1);

  return {
    name: capitalizedString,
    status: "Available",
  };
};

console.log(pipe(" aPple "));

// --------------------------------------------------

const BankAccount = (() => {
  let balance = 0;
  return {
    deposit: (amount) => {
      balance += amount;
    },
    withdraw: (amount) => {
      if (amount <= balance) balance -= amount;
    },
    getBalance: () => balance,
  };
})();

BankAccount.deposit(100);
BankAccount.withdraw(50);
console.log(BankAccount.getBalance());
// --------------------------------------------------

/* Q4 Singleton Pattern
Create a Logger singleton. Verify multiple getInstance() calls return the same object. */

// --------------------------------------------------

/* Q5 Observer / Pub-Sub
Implement EventBus with subscribe/publish. Notify Inventory, Email and Analytics when an order is
placed */

// --------------------------------------------------

class CreditCard {
  pay(amount) {
    console.log(amount);
  }
}
class UPI {
  pay(amount) {
    console.log(amount);
  }
}
class Cash {
  pay(amount) {
    console.log(amount);
  }
}

class PaymentFactory {
  static createPayment(type) {
    if (type === "Credit Card") return new CreditCard();
    if (type === "UPI") return new UPI();
    if (type === "Cash") return new Cash();
  }
}

PaymentFactory.createPayment("Cash").pay(20);
// --------------------------------------------------

const withExecutionTime = (fn) => {
  return (...args) => {
    const start = performance.now();
    const result = fn(...args);
    const end = performance.now();
    console.log(end - start);
    return result;
  };
};

const smallTask = withExecutionTime(() => "Done");
console.log(smallTask());

// 8!

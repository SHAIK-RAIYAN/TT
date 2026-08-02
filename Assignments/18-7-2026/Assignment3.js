"use strict";

class Account {
  constructor(username) {
    this.username = username;
  }
  _failedAttempts = 0;
  _isLoggedIn = false;

  login(password, correctPassword) {
    if (this._failedAttempts >= 3) {
      console.log("Account locked");
      return;
    }

    if (password !== correctPassword) {
      this._failedAttempts++;
      console.log("Incorrect password");
      return;
    }
    this._isLoggedIn = true;
    this._failedAttempts = 0;
  }

  set failedAttempts(value) {
    if (value < 0) {
      console.log("Failed attempts cannot be negative");
      return;
    }
    this._failedAttempts = value;
  }

  get status() {
    if (this._failedAttempts >= 3) {
      return "Locked";
    }
    if (this._isLoggedIn) {
      return "SuccessLogged in";
    }
    return "Logged out";
  }
}

const acc = new Account("neha");

acc.login("wrongPass", "pass");
console.log(acc.status);
acc.login("wrongPass", "pass");
console.log(acc.status);
// acc.login("wrongPass", "pass");
// console.log(acc.status);
acc.login("pass", "pass");
console.log(acc.status);

try {
  acc.status = "Logged in";
} catch (error) {
  console.log(error.message);
  console.log(acc.status);
}

class User {
  static totalUsers = 0;
  constructor(username) {
    this.username = username;
    User.totalUsers++;
  }

  logout() {
    console.log(`${this.username} logged out`);
  }
}

class AdminUser extends User {
  #password;
  constructor(username, password) {
    super(username);
    this.#password = password;
  }

  login(attempt) {
    if (attempt === this.#password) {
      console.log("Access granted");
      return;
    }
    console.log("Access denied");
  }

  logout() {
    super.logout();
    console.log("(admin session cleared)");
  }

  get hasPassword() {
    if (this.#password) {
      return true;
    }
    return false;
  }
}

class GuestUser extends User {
  constructor(username) {
    super(username);
  }
  logout() {
    super.logout();
    console.log("(guest data discarded)");
  }
}

const admin = new AdminUser("neha", "s3cret");
const guest = new GuestUser("visitor1");
admin.login("wrong");
admin.login("s3cret");

const sessions = [admin, guest];
sessions.forEach((sess) => sess.logout());

console.log(User.totalUsers);

//  accessing admin.#password directly from outside the class would throw a SyntaxError
console.log(admin.hasPassword);

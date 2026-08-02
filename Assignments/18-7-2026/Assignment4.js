const sessionHandler = {
  role: "guest",

  login: function () {
    return `${this.username} logged in as ${this.role}`;
  },

  logout: function () {
    return `${this.username} logged out`;
  },
};

const user1 = Object.create(sessionHandler);
user1.username = "arjun";

const user2 = Object.create(sessionHandler);
user2.username = "sara";
user2.role = "admin";

console.log(user1.login());
console.log(user2.login());
// user1 logs in as "guest" (read from the prototype) while user2 logs in as "admin"  (read from its own property, which takes priority).

sessionHandler.role = "member";
console.log(user1.login());
//  (user1 has no own role, so it always looks up the prototype live) while user2.login() still says "admin" and is unaffected

console.log(Object.keys(user1));

console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(user1)));

// login/logout are not duplicated in memory
// each user got its own separate copy of the method

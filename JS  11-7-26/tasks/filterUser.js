function filterUsers(users, key, value) {
  if (key == "salary") {
    return users.filter((user) => user.salary <= value);
  }
  return users.filter((user) => user[key] === value);
}

module.exports = { filterUsers };

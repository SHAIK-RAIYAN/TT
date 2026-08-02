const config = {
  host: "localhost",
  port: 8080,
  db: { name: "orders", replica: null },
};

const {
  host,
  port: PORT,
  db: { name: dbName, replica = "primary" },
  timeout = 5000,
  region = "ap-south-1",
} = config;

const arr = [1, 2, , 4];
const [first, second, third = 99, fourth] = arr;

console.log({ PORT, dbName, replica, timeout, third, region });

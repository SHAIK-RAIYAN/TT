const platformArrivals = [
  "Chennai Exp",
  "Nellore Local",
  "Bangalore SF",
  "Vijayawada Pass",
];

function getSortedBoard(trains) {
  return [...trains].sort();
}

const sortedBoard = getSortedBoard(platformArrivals);
console.log("Sorted board:", sortedBoard);
console.log("Original array:", platformArrivals);

const reversedBoard = [...platformArrivals].reverse();

const lastTwo = platformArrivals.slice(-2);
console.log("Last two arrivals:", lastTwo);

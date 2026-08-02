// greet();

// function greet() {
//   console.log("hi");
// }

// const sayBye = function () {
//   console.log("Byeee !");
// };

// sayBye();

const team = {
  name: "Devs",
  regular: function () {
    console.log(this.name);
  },

  arrow: () => {
    console.log(this.name);
  },
};

team.regular();
team.arrow();

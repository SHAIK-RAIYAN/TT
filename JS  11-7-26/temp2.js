// Print hello 10 times
// let count = 1;

// let time = setInterval(() => {
//   count++;
//   console.log("hello");

//   if (count == 10) {
//     clearInterval(time);
//   }
// }, 200);

// // reverse string
// let a = "hello";

// let b = "";

// for (let i = a.length-1; i >= 0; i--) {
//   b = b + a[i];
// }

// console.log(b);

// Print hello 10 times
// let count = 1;
// function printHello() {
//   console.log("Hello");

//   count++;

//   if (count == 10) {
//     return;
//   }
//   printHello();
// }

// printHello();

// word count in a paragraph
// function manualTrim(paragraph) {
//   let si = 0;
//   let ei = paragraph.length - 1;

//   while (paragraph[si] == " ") {
//     si++;
//   }

//   while (paragraph[ei] == " ") {
//     ei--;
//   }

//   return paragraph.slice(si, ei + 1);
// }

// let para = "   this is a  short    para   ";

// let wordCount = 0;
// // para = para.trim();
// para = manualTrim(para);
// console.log(para);

// if (para.length == 0) {
//   console.log(wordCount);
// } else {
//   for (let i = 0; i < para.length; i++) {
//     if (para[i] == " " && para[i + 1] != " ") {
//       wordCount++;
//     }
//   }
//   console.log(wordCount);
// }

// console.log(para.trim().split(" ").length);

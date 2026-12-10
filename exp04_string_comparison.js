let str1 = "Hello";
let str2 = "hello";

console.log("Using === :", str1 === str2);
console.log("Ignoring case:", str1.toLowerCase() === str2.toLowerCase());
console.log("Using localeCompare():", str1.localeCompare(str2));
console.log("Same length?:", str1.length === str2.length);

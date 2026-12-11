let str1 = "Hello";
let str2 = "hello";

document.getElementById("output").innerHTML =
  "Using === : " + (str1 === str2) + "<br>" +
  "Ignoring case: " + (str1.toLowerCase() === str2.toLowerCase()) + "<br>" +
  "Using localeCompare(): " + str1.localeCompare(str2) + "<br>" +
  "Same length?: " + (str1.length === str2.length);

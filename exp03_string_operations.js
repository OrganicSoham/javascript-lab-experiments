let str = "JavaScript Lab";

document.getElementById("output").innerHTML =
  "Original: " + str + "<br>" +
  "Length: " + str.length + "<br>" +
  "Uppercase: " + str.toUpperCase() + "<br>" +
  "Lowercase: " + str.toLowerCase() + "<br>" +
  "Slice (0 to 10): " + str.slice(0, 10) + "<br>" +
  "Replace: " + str.replace("Lab", "Program") + "<br>" +
  "Index of 'Lab': " + str.indexOf("Lab");

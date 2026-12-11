let fruits = ["Apple", "Banana", "Mango"];
let text = "Initial Array: " + fruits + "<br>";

fruits.push("Orange");
text += "After push: " + fruits + "<br>";

fruits.pop();
text += "After pop: " + fruits + "<br>";

fruits.unshift("Grapes");
text += "After unshift: " + fruits + "<br>";

fruits.shift();
text += "After shift: " + fruits + "<br>";

text += "Length: " + fruits.length + "<br>";
text += "Sorted: " + fruits.sort();

document.getElementById("output").innerHTML = text;

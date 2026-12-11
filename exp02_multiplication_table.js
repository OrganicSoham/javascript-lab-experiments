let num = 5;
let text = "";

for (let i = 1; i <= 10; i++) {
  text += num + " x " + i + " = " + (num * i) + "<br>";
}

document.getElementById("output").innerHTML = text;

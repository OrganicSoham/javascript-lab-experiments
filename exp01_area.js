let base = 10, height = 5;
let triangleArea = 0.5 * base * height;

let length = 8, width = 4;
let rectangleArea = length * width;

let radius = 7;
let circleArea = Math.PI * radius * radius;

document.getElementById("output").innerHTML =
  "Area of Triangle: " + triangleArea + "<br>" +
  "Area of Rectangle: " + rectangleArea + "<br>" +
  "Area of Circle: " + circleArea.toFixed(2);

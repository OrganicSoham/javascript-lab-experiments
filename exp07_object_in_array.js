let students = [{ name: "Amit", roll: 1 }];
let newStudent = { name: "Priya", roll: 2 };

students.push(newStudent);
document.getElementById("output").innerHTML =
  "Updated Array: " + JSON.stringify(students) + "<br>" +
  "Is 'students' an array? " + Array.isArray(students) + "<br>" +
  "Is 'newStudent' an array? " + Array.isArray(newStudent);

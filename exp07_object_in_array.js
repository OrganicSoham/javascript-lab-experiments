let students = [{ name: "Amit", roll: 1 }];
let newStudent = { name: "Priya", roll: 2 };

students.push(newStudent);
console.log("Updated Array:", students);

console.log("Is 'students' an array?", Array.isArray(students));
console.log("Is 'newStudent' an array?", Array.isArray(newStudent));

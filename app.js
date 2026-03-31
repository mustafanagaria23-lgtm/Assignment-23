console.log("=============PART 1===========");
console.log("     ");

let students = [
  { id: 1, name: "Ali", age: 18, marks: 85, isPresent: true },
  { id: 2, name: "Ahmad", age: 20, marks: 45, isPresent: false },
  { id: 3, name: "Zubair", age: 19, marks: 72, isPresent: true },  
  { id: 4, name: "Sara", age: 21, marks: 95, isPresent: true },
  { id: 5, name: "Hina", age: 17, marks: 55, isPresent: false }
];

let studentNames = []   
studentNames = students.map(student => student.name)
console.log(studentNames)

console.log("     ");

let studentMarks = []   
studentMarks = students.map(student => student.marks)
console.log(studentMarks)

console.log("     ");

let studentDetails = []
studentDetails = students.map(student => {
  return {
    id: student.id,
    name: student.name,
    age: student.age,
    isPassed: student.marks >= 50 ? "Passed" : "Failed"
  }
})
console.log(studentDetails)

console.log("     ");

let studentNamesUpperCase = []   
studentNamesUpperCase = students.map(student => student.name.toUpperCase())
console.log(studentNamesUpperCase)


console.log("     ");
console.log("=============PART 2===========");
console.log("     ");

students.filter(student => student.isPresent).map(student => {
  console.log(`${student.name} is present`)
})

console.log("     ");
students.filter(student => student.marks >= 50).map(student => {
  console.log(`${student.name} has passed with marks: ${student.marks}`)
})

console.log("     ");  

students.filter(student => student.marks <= 50).map(student => {
    console.log(`${student.name} has failed with marks: ${student.marks}`)
})
console.log("     ");

students.filter(student => student.age > 18).map(student => {
    console.log(`${student.name} is above 18 years old`)
})

console.log("     ");
console.log("=============PART 3===========");
console.log("     ");

let PassedStudents = [];
PassedStudents = students.filter(student => student.marks >= 50).map(student => student.name)
console.log("Passed Students:", PassedStudents);

console.log("     ");

let AbsentStudents = [];
AbsentStudents = students.filter(student => !student.isPresent).map(student => student.name)
console.log("Absent Students:", AbsentStudents);

console.log("     ");

let IdOfPresentStudents = [];
IdOfPresentStudents = students.filter(student => student.isPresent).map(student => student.id)
console.log("IDs of Present Students:", IdOfPresentStudents);

console.log("     ");

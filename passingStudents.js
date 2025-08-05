// Advanced JavaScript Exercise Solution

const students = [
  { name: "Ana", score: 90 },
  { name: "Luis", score: 65 },
  { name: "Emma", score: 85 },
];

const getPassingStudents = (students) =>
  students
    .filter((student) => student.score >= 70)
    .map((student) => `${student.name}`);

const passedStudents = getPassingStudents(students);

console.log(passedStudents); // ["Ana", "Emma"]

const students = [
    {name: '민수',score:75},
    {name: '지우',score:92},
    {name: '현우',score:84},
    {name: '서연',score:68},
];

const passedStudents = students.filter(student => student.score >= 80);
const passedNames = passedStudents.map(student => student.name);
console.log(passedNames);

const students = [
    { name: "Nguyễn Văn A", score: 8.5 },
    { name: "Trần Thị B", score: 4.2 },
    { name: "Lê Văn C", score: 9.0 },
    { name: "Phạm Văn D", score: 3.5 }
];


const excellentStudents = students.filter(student => student.score >= 8.0);

console.log("Danh sách sinh viên xuất sắc:");
console.log(excellentStudents);



const hasWeakStudent = students.some(students => students.score < 4.0);

if (hasWeakStudent) {
    console.log("Có sinh viên yếu");
} else {
    console.log("Không có sinh viên yếu");
}



const studentLabels = students.map(students => 
    `Tên: ${students.name} - Điểm: ${students.score}`
);

console.log("Danh sách hiển thị:");
console.log(studentLabels);
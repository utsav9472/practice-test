let output = document.getElementById("output")
let students = [
    { name: "Rahul", rollNumber: 101, hindi: 85, english: 78, maths: 92, science: 88, computer: 95 },
    { name: "Priya", rollNumber: 102, hindi: 90, english: 85, maths: 88, science: 92, computer: 96 },
    { name: "Amit", rollNumber: 103, hindi: 75, english: 80, maths: 70, science: 82, computer: 89 },
    { name: "Neha", rollNumber: 104, hindi: 88, english: 91, maths: 95, science: 87, computer: 93 },
    { name: "Karan", rollNumber: 105, hindi: 65, english: 72, maths: 80, science: 75, computer: 85 },
    { name: "Sneha", rollNumber: 106, hindi: 92, english: 89, maths: 94, science: 90, computer: 98 },
    { name: "Vishal", rollNumber: 107, hindi: 70, english: 68, maths: 75, science: 72, computer: 80 },
    { name: "Anjali", rollNumber: 108, hindi: 86, english: 94, maths: 89, science: 91, computer: 95 },
    { name: "Rohit", rollNumber: 109, hindi: 78, english: 82, maths: 85, science: 79, computer: 88 },
    { name: "Pooja", rollNumber: 110, hindi: 95, english: 93, maths: 97, science: 96, computer: 99 }
];

function Display() {
    for (let i = 0; i <= students.length; i++) {
        output.innerHTML += `
                       <p> Name : ${students[i].name}<br></p>
                        <p>Roll No : ${students[i].rollNumber}<br></p>
                        <p> Hindi marks : ${students[i].hindi}<br></p>
                        <p> English marks :${students[i].english}<br></p>
                        <p> Maths Marks : ${students[i].maths}<br></p>
                        <p>Science Marks : ${students[i].science}<br></p>
                        <p>Computer Marks : ${students[i].computer}<br></p>`
    }
}
Display()
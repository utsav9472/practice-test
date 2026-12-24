let output = document.getElementById("output")
let showgrades = document.getElementById("showgrades")
let high_low = document.getElementById("high_low")
let class_statics = document.getElementById("class_statics")
let Searchbar = document.getElementById("searchbar")
let students = [
    { name: "Rahul", rollNumber: 101, hindi: 85, english: 78, maths: 92, science: 78, computer: 95 },
    { name: "Priya", rollNumber: 102, hindi: 50, english: 85, maths: 88, science: 92, computer: 96 },
    { name: "Amit", rollNumber: 103, hindi: 75, english: 30, maths: 70, science: 82, computer: 89 },
    { name: "Neha", rollNumber: 104, hindi: 88, english: 91, maths: 95, science: 87, computer: 93 },
    { name: "Karan", rollNumber: 105, hindi: 65, english: 72, maths: 80, science: 75, computer: 85 },
    { name: "Sneha", rollNumber: 106, hindi: 30, english: 50, maths: 50, science: 20, computer: 10 },
    { name: "Vishal", rollNumber: 107, hindi: 70, english: 68, maths: 75, science: 72, computer: 80 },
    { name: "Anjali", rollNumber: 108, hindi: 86, english: 94, maths: 89, science: 91, computer: 95 },
    { name: "Rohit", rollNumber: 109, hindi: 78, english: 82, maths: 55, science: 79, computer: 88 },
    { name: "Pooja", rollNumber: 110, hindi: 60, english: 73, maths: 47, science: 26, computer: 99 }
];
let studentData = students

function Display() {
    output.innerHTML = "";
    showgrades.innerHTML = "";
    high_low.innerHTML = "";
    class_statics.innerHTML = "";

    let Topper = students[0];
    let highestMarks = 0;
    let highestpercentage = 0;
    let Lowestpercentage = 100;
    let failedStudents = [];
    let passStudent = [];
    let Avgpercentage;
    let Percentage;

    for (let i = 0; i < studentData.length; i++) {
        let Totalmarks = (studentData[i].hindi + studentData[i].english + studentData[i].maths + studentData[i].science + studentData[i].computer)
        Percentage = ((studentData[i].hindi + studentData[i].english + studentData[i].maths + studentData[i].science + studentData[i].computer) / 5).toFixed(2)
        Avgpercentage = (Percentage / 10).toFixed(2) + "%"

        // ========================================================= Display Student Information =======================================================================

        let singleinfo = document.createElement("div")
        singleinfo.id = "singlestudent"
        singleinfo.innerHTML += `
                       <p> Name : ${studentData[i].name} <br></p>
                        <p>Roll No :${studentData[i].rollNumber} <br></p>
                        <p> Hindi marks :${studentData[i].hindi} <br></p>
                        <p> English marks :${studentData[i].english} <br></p>
                        <p> Maths Marks : ${studentData[i].maths} <br></p>
                        <p>Science Marks :${studentData[i].science} <br></p>
                        <p>Computer Marks :${studentData[i].computer} <br></p>
                        <p>Total marks : ${Totalmarks} </p>
                        <p>Percentage : ${Percentage}% </p>`
        output.append(singleinfo)
        let gradecontainer = document.createElement("div")

        //===============================================GRADE Distribution ====================================================
        if (Percentage > 90 && Percentage < 100 &&
            studentData[i].hindi > 33 &&
            studentData[i].english > 33 &&
            studentData[i].maths > 33 &&
            studentData[i].science > 33 &&
            studentData[i].computer > 33
        ) {
            gradecontainer.innerHTML += `<h2>Name : ${studentData[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = A+ </p>`

        }
        else if (Percentage > 80 && Percentage < 89 &&
            studentData[i].hindi > 33 &&
            studentData[i].english > 33 &&
            studentData[i].maths > 33 &&
            studentData[i].science > 33 &&
            studentData[i].computer > 33
        ) {
            gradecontainer.innerHTML += `<h2>Name : ${studentData[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = A </p>`
        }
        else if (Percentage > 70 && Percentage < 79 &&
            studentData[i].hindi > 33 &&
            studentData[i].english > 33 &&
            studentData[i].maths > 33 &&
            studentData[i].science > 33 &&
            studentData[i].computer > 33
        ) {
            gradecontainer.innerHTML += `<h2>Name : ${studentData[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = B </p>`
        }
        else if (Percentage > 60 && Percentage < 69 &&
            studentData[i].hindi > 33 &&
            studentData[i].english > 33 &&
            studentData[i].maths > 33 &&
            studentData[i].science > 33 &&
            studentData[i].computer > 33
        ) {
            gradecontainer.innerHTML += `<h2>Name : ${studentData[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = C </p>`
        }
        else if (Percentage > 40 && Percentage < 59 &&
            studentData[i].hindi > 33 &&
            studentData[i].english > 33 &&
            studentData[i].maths > 33 &&
            studentData[i].science > 33 &&
            studentData[i].computer > 33
        ) {
            gradecontainer.innerHTML += `<h2>Name : ${studentData[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = D </p>`
        }
        else if (Percentage < 40 ||
            studentData[i].hindi < 33 ||
            studentData[i].english < 33 ||
            studentData[i].maths < 33 ||
            studentData[i].science < 33 ||
            studentData[i].computer < 33) {
            gradecontainer.innerHTML += `<h2>Name : ${studentData[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = FAIL </p>`
        }
        showgrades.append(gradecontainer)

        //=================================================== Find Topper ========================================================

        if (Totalmarks > highestMarks) {
            highestMarks = Totalmarks;
            Topper = studentData[i];
        }
        //============================================= Find Failed Student =========================================================== 
        if (
            Percentage < 40 ||
            studentData[i].hindi < 33 ||
            studentData[i].english < 33 ||
            studentData[i].maths < 33 ||
            studentData[i].science < 33 ||
            studentData[i].computer < 33
        ) {
            failedStudents.push({
                name: studentData[i].name,
                rollNumber: studentData[i].rollNumber,
                totalMarks: Totalmarks,
                percentage: Percentage
            });
        }
        //========================================================== Find PASS Student And push into array ==========================================
        if (Percentage > 40 &&
            studentData[i].hindi > 33 &&
            studentData[i].english > 33 &&
            studentData[i].maths > 33 &&
            studentData[i].science > 33 &&
            studentData[i].computer > 33
        ) {
            passStudent.push(studentData[i])
        }
        // ================================================ Find Highest & Lower Percentage ============================================================
        if (Percentage > highestpercentage) {
            highestpercentage = Percentage;
        }
        if (Percentage < Lowestpercentage) {
            Lowestpercentage = Percentage;
        }
    }
    // ========================================================= Display Topper =======================================================================
    high_low.innerHTML += `<div><p>Topper :${Topper.name}</p>
    <p>Roll Number:${Topper.rollNumber}</p>
    <p>Highest Marks:${highestMarks}</p>
    <p>Percentage:${((highestMarks / 500) * 100).toFixed(2) + "%"}</p></div>`
    // ========================================================= Display Failed Student =======================================================================

    failedStudents.forEach((student) => {
        high_low.innerHTML += `
        <div>
            <p>Failed Student : ${student.name}</p>
            <p>Roll Number : ${student.rollNumber}</p>
            <p>Total Marks : ${student.totalMarks}</p>
            <p>Percentage : ${student.percentage}%</p>
            <p>Result : FAIL</p>
        </div>
    `;
    });
    // ========================================================= Display Class Statics =======================================================================

    class_statics.innerHTML += `
                            <p>Total Students = ${students.length}</p>
                            <p>Total Pass Students =${passStudent.length}</p>
                            <p> Total Failed Students = ${failedStudents.length}</p>
                            <p>Class Avg. Percentage = ${Avgpercentage}</p>
                            <p>Highest Percentage = ${highestpercentage}%</p>
                            <p>Lowest Percentage = ${Lowestpercentage}%</p>`


}
// ========================================================= Search Bar =======================================================================

Searchbar.addEventListener("input", () => {
    let value = Searchbar.value.toLowerCase()
    studentData = students.filter((student) => {
        return student.name.toLocaleLowerCase().includes(value) ||
            student.rollNumber.toString().includes(value)
    })
    Display()
})


Display()
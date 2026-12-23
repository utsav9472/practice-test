let output = document.getElementById("output")
let showgrades = document.getElementById("showgrades")
let students = [
    { name: "Rahul", rollNumber: 101, hindi: 85, english: 78, maths: 92, science: 78, computer: 95 },
    { name: "Priya", rollNumber: 102, hindi: 90, english: 85, maths: 88, science: 92, computer: 96 },
    { name: "Amit", rollNumber: 103, hindi: 75, english: 30, maths: 70, science: 82, computer: 89 },
    { name: "Neha", rollNumber: 104, hindi: 88, english: 91, maths: 95, science: 87, computer: 93 },
    { name: "Karan", rollNumber: 105, hindi: 65, english: 72, maths: 80, science: 75, computer: 85 },
    { name: "Sneha", rollNumber: 106, hindi: 92, english: 49, maths: 94, science: 90, computer: 98 },
    { name: "Vishal", rollNumber: 107, hindi: 70, english: 68, maths: 75, science: 72, computer: 80 },
    { name: "Anjali", rollNumber: 108, hindi: 86, english: 94, maths: 89, science: 91, computer: 95 },
    { name: "Rohit", rollNumber: 109, hindi: 78, english: 82, maths: 55, science: 79, computer: 88 },
    { name: "Pooja", rollNumber: 110, hindi: 60, english: 73, maths: 47, science: 26, computer: 99 }
];


function Display() {
    for (let i = 0; i <= students.length; i++) {
        let Totalmarks = (students[i].hindi + students[i].english + students[i].maths + students[i].science + students[i].computer)
        let Percentage = (students[i].hindi + students[i].english + students[i].maths + students[i].science + students[i].computer) / 5

        let singleinfo = document.createElement("div")
        singleinfo.id = "singlestudent"
        singleinfo.innerHTML += `
                       <p> Name : ${students[i].name} <br></p>
                        <p>Roll No :${students[i].rollNumber} <br></p>
                        <p> Hindi marks :${students[i].hindi} <br></p>
                        <p> English marks :${students[i].english} <br></p>
                        <p> Maths Marks : ${students[i].maths} <br></p>
                        <p>Science Marks :${students[i].science} <br></p>
                        <p>Computer Marks :${students[i].computer} <br></p>
                        <p>Total marks : ${Totalmarks} </p>
                        <p>Percentage : ${Percentage}% </p>`
        output.append(singleinfo)
        let gradecontainer = document.createElement("div")
        if (Percentage > 90 && Percentage < 100) {
            gradecontainer.innerHTML += `<h2>Name : ${students[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = A+ </p>`

        }
        else if (Percentage > 80 && Percentage < 89) {
            gradecontainer.innerHTML += `<h2>Name : ${students[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = A </p>`
        }
        else if (Percentage > 70 && Percentage < 79) {
            gradecontainer.innerHTML += `<h2>Name : ${students[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = B </p>`
        }
        else if (Percentage > 60 && Percentage < 69) {
            gradecontainer.innerHTML += `<h2>Name : ${students[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = C </p>`
        }
        else if (Percentage > 40 && Percentage < 59) {
            gradecontainer.innerHTML += `<h2>Name : ${students[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = D </p>`
        }
        else if (Percentage < 40 || students[i].hindi <33 ||students[i].english <33 || students[i].maths <33 ||students[i].science <33 || students[i].computer <33) {
            gradecontainer.innerHTML += `<h2>Name : ${students[i].name} </h2>
                                    <p>Percentage : ${Percentage} %<p>
                                   <p> Grade = FAIL </p>`
        }
        showgrades.append(gradecontainer)
    }
}
Display()
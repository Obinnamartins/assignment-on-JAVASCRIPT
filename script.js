let studentName = prompt("Enter student name");
let studentScore = prompt("Enter student score");
const gradeScore = 70;

if (studentScore >= gradeScore){
    alert(studentName +"get A");
} else{
    alert(studentName +" your score is below the gradeScore,try again next time ")
}
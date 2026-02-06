//                                                     Generated Message

function generateMessage(Areeb) { 
    return `Hello! This is a Function generated message from Location-2.js .`;
}
console.log(generateMessage("Areeb"));

//                                                    generated result Message


function generateResult(name,course,score){
const status = score >= 50 ? "Pass" : "Fail";
const   grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : score >= 50 ? "D" : "F";
return `Student Name: ${name}\nCourse: ${course}\nScore: ${score}\nStatus: ${status}\nGrade: ${grade}\nMessage: ${
    status === "Pass" ? "Congratulations on passing!" : "Better luck next time!"
 }}`;
}
console.log(generateResult("Areeb", "JavaScript", 74));
console.log(generateResult("Sattar", "Accounting", 80));
console.log(generateResult("Huzifa", "Physics",74));
console.log(generateResult("Ali", "Mathematics", 45));
console.log(generateResult("unknow", "Chemistry", 92));



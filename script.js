// Create a student object with different properties
const student = {
    name: "Eunice",
    age: 21,
    course: "Certified Nurse Assistant",
    score: 80,
    isRegistered: true
};

// Display the student's name
console.log(student.name);

// Display the student's age
console.log(student.age);

// Display the whole student object
console.log(student);

// Check whether the student passed or failed
if (student.score >= 50) {
    console.log("Passed");
} else {
    console.log("Failed");
}


// Create an array of student names
let studentNames = ["Abraham", "Daniel", "Mary", "Chris", "Dalia"];

// Display all student names
console.log(studentNames);

// Display the first and last student in the array
console.log(studentNames[0] + ", " + studentNames[4]);

// Add a new student to the end of the array
studentNames.push("Patrick");

// Display the updated array
console.log(studentNames);

// Remove the first student from the array
studentNames.shift();

// Display the array after removing the first student
console.log(studentNames);

// Loop through the array and display every student's name
for (let i = 0; i < studentNames.length; i++) {
    console.log(studentNames[i]);
}


// Blueprint (Constructor Function) for creating student objects
function Student(name, score) {
    this.name = name;
    this.score = score;
}

// Create an array of student objects
let students = [
    new Student("John", 85),
    new Student("Mary", 90),
    new Student("Peter", 45),
    new Student("Grace", 88),
    new Student("James", 30)
];

// Loop through each student and display their result
for (let student of students) {
    if (student.score >= 50) {
        console.log(student.name + ", " + student.score + ", Passed");
    } else {
        console.log(student.name + ", " + student.score + ", Failed");
    }
}


// Create a StudentRecord class
class StudentRecord {

    // Constructor runs whenever a new student is created
    constructor(name, age, course, score) {
        this.name = name;
        this.age = age;
        this.course = course;
        this.score = score;
    }

    // Method to introduce the student
    introduce() {
        console.log("Hello " + this.name + "!");
    }

    // Method to check whether the student passed or failed
    checkResult() {
        if (this.score >= 50) {
            console.log("Pass");
        } else {
            console.log("Fail");
        }
    }
}

// Create three student objects using the class
let student1 = new StudentRecord("John", 20, "Computer Science", 75);
let student2 = new StudentRecord("Mary", 19, "Business", 45);
let student3 = new StudentRecord("Peter", 21, "Information Technology", 60);

// Call the introduce() and checkResult() methods for each student
student1.introduce();
student1.checkResult();

student2.introduce();
student2.checkResult();

student3.introduce();
student3.checkResult();
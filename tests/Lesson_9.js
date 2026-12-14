//Destructuring
let languages = ["JavaScript", "Python", "Java"];
let [first,second]=languages;
console.log(first);
console.log(second);

let student = {
    name: "Varna",
    course: "Playwright",
    level: "Beginner"
};
let {name,course}=student;
console.log(name);
console.log(course);

//Promises and async
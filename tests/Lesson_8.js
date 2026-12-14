//Strings
let username = "  Varna Ram  ";
console.log(username.length);
let name= username.trim();
console.log(name.toUpperCase());
console.log(name.includes("Ram"));
console.log(name.slice(0,5));
console.log(`My name is ${name}`);

//Objects
let employee={name: "Varna", company: "Accenture", role:"Automation tester", experience: "6 months"};
console.log(employee.name);
console.log(employee["company"]);
employee.role="QA Engineer";
employee.location="Chennai"; 
console.log(employee);


//Array of Objects
let students=[{name:"Varna", marks:85},{name:"Ravi", marks:90},{name:"Priya",marks:75}]
console.log(students[0].name);
console.log(students[1].marks);
for(let i=0; i<students.length;i++){
  console.log(students[i].name);
}
students.push({name:"Arun",marks:"88"})

//Array methods
//1.foreach
let employees = [
    {name: "Varna", role: "Tester"},
    {name: "Ravi", role: "Developer"},
    {name: "Priya", role: "Manager"}
];
employees.forEach(function(employee){
  console.log(employee.name);
});
employees.forEach(employee=>{
  console.log(employee.role);
});
employees.forEach(function(employee){
  console.log(employee.name,employee.role);
});

//2.map
let numbers1 = [10, 20, 30, 40, 50];
let result= numbers1.map(number=>{
  return number*3;
});
console.log(result);

//3.filter
let numbers2 = [12, 25, 30, 45, 50, 65, 80];
let res=numbers2.filter(number=>{
  return number>=40;
})
console.log(res);

//4.find
let students1 = [
    {name: "Varna", marks: 85},
    {name: "Ravi", marks: 45},
    {name: "Priya", marks: 90},
    {name: "Arun", marks: 75}
];
let result2=students1.find(student=>{
  return student.name==="Varna";
});
console.log(result2);
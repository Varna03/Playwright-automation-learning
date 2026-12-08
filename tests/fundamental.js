let Username="Varna"
let age=23
if (age>=18){
  console.log("Eligible")
}
else{ console.log("Not Eligible")}

let username = "Varna";
let password = "12345";
if (username  === "Varna" && password === "12345"){
  console.log("Login Successful");
}
else{
  console.log("Invalid Credentials");
}

function hello(name, age){
  console.log("Her name is " + name, " and her age is " + age);}
hello("Varna",23);

//Return statement
function add(a,b){
  console.log(a+b);
}

let result = add(12,13);
console.log(result);


function login(username,password){
  if (username==="Varna" && password==="12345"){
    console.log("Login Successfull");
  }
  else{
    console.log("Invalid Credentials");
  }
}
login("Varna","12345")

function CheckNumber(num){
  if(num % 2 == 0){
    console.log("Even Number");
  }
  else{
    console.log("Odd Number");
  }
}
CheckNumber(5)

//Array
let marks=[85, 90, 72, 65, 95]
console.log(marks[0]);
console.log(marks[4]);
console.log(marks.length);

marks.push(88);
marks[2]=75;
console.log(marks);
for(let i=0;i<marks.length;i++){
  console.log(marks[i]);
}

//Array functions
let fruits = ["Apple", "Banana", "Mango"];
fruits.push("Orange");
fruits.pop();
fruits.unshift("Grapes");
console.log(fruits.includes("Mango"));
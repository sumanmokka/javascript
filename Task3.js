

1.//Convert string from prompt → number and add 10
let num3 = Number(prompt("Enter a number:"));
console.log(num + 10);

2.// Take two numbers using prompt and print sum
let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
console.log(a + b);

3.//. Check Boolean value from user input
let value = prompt("Enter any value:");
console.log(Boolean(value));

4.//Convert "123" to number and multiply by 5
let num1= Number("123");
console.log(num1* 5);

5.//Convert true and false into numbers
console.log(Number(true));  
console.log(Number(false));

6.//Check if string becomes true or false
let text = prompt("Enter text:");
console.log(Boolean(text));

7.//. Convert "100" and "50" to numbers and find difference
let a1 = Number("100");
let b1 = Number("50");
console.log(a - b);
8.//. Convert null, undefined and "" to numbers
console.log(Number(null));
console.log(Number(undefined));
console.log(Number(""));

9.//Add "10" and 20
console.log("10" + 20);

10.//Convert "25" to number and check greater than 20
let num2 = Number("25");
console.log(num > 20);

11.//If / Else Tasks
let age = Number(prompt("Enter age:"));

12.//Positive or negative
if(age >= 18){
console.log("Eligible to vote");
}else{
console.log("Not eligible");
}

13.//Even or Odd
let num4= Number(prompt("Enter number"));
if(num >= 0){
console.log("Positive");
}else{
console.log("Negative");
}

14.//. Largest of 3 numbers
let a4 = Number(prompt("Enter number1"));
let b4 = Number(prompt("Enter number2"));
let c = Number(prompt("Enter number3"));
console.log(Math.max(a,b,c));

15.//Temperature chec
let temp = Number(prompt("Enter temperature"));
if(temp > 35){
console.log("Hot day");
}else if(temp < 20){
console.log("Cold day");
}else{
console.log("Normal weather");
}

16.//Pass or Fail
let marks = Number(prompt("Enter marks"));
if(marks >= 35){
console.log("Pass");
}else{
console.log("Fail");
}

17.//. Login validation
let username = prompt("Enter username");
let password = prompt("Enter password");
if(username === "admin" && password === "1234"){
console.log("Login Successful");
}else{
console.log("Invalid Login");
}

18.//Leap yea
let year = Number(prompt("Enter year"));
if(year % 4 === 0){
console.log("Leap Year");
}else{
console.log("Not Leap Year");
}

19.//Time greeting
let time = Number(prompt("Enter time (0-24)"));
if(time < 12){
console.log("Morning");
}else if(time < 17){
console.log("Afternoon");
}else if(time < 20){
console.log("Evening");
}else{
console.log("Night");
}

20.//. Salary tax
let salary = Number(prompt("Enter salary"));
if(salary >= 50000){
console.log("Tax:", salary * 0.20);
}else if(salary >= 30000){
console.log("Tax:", salary * 0.10);
}else{
console.log("No Tax");
}
21.//Print 1–10
for(let i=1;i<=10;i++){
console.log(i);
}

22.//. Countdown 10–1
for(let i=10;i>=1;i--){
console.log(i);
}

23.//Even numbers 1–50
for(let i=1;i<=50;i++){
if(i % 2 === 0){
console.log(i);
}
}
24.//Odd numbers 1–50
for(let i=1;i<=50;i++){
if(i % 2 !== 0){
console.log(i);
}
}

25.//Multiplication table
let num6 = Number(prompt("Enter number"));
for(let i=1;i<=10;i++){
console.log(num * i);
}

26.//Sum 1–100
let sum = 0;
for(let i=1;i<=100;i++){
sum += i;
}
27.//Factoria
console.log(sum);
let num = Number(prompt("Enter number"));
let fact = 1;
for(let i=1;i<=num;i++){
fact *= i;
}
console.log(fact);

28.//Count numbers divisible by
let count = 0;
for(let i=1;i<=100;i++){
if(i % 5 === 0){
count++;
}
}
console.log(count);

29.//Square numbers 1–10
for(let i=1;i<=10;i++){
console.log(i * i);
}

30.//Reverse number
let num7 = 1234;
let reverse = 0;
while(num > 0){
let digit = num % 10;
reverse = reverse * 10 + digit;
num = Math.floor(num / 10);
}

console.log(reverse);

31.//Array Tasks
let fruits = ["apple","banana","orange"];
for(let fruit of fruits){
console.log(fruit);
}

32.//. Count elements
let arr1 = [10,20,30,40];
console.log(arr.length);

33.//Largest number in array
let ar2r = [5,10,20,8];
console.log(Math.max(...arr));
34.//Sum of array
let arr = [1,2,3,4];
let sum2 = 0;
for(let num of arr){
sum += num;
}

console.log(sum);

35.//Print even number
let arr9 = [2,5,8,11,20];
for(let num of arr){
if(num % 2 === 0){
console.log(num);
}
}

36.//Print keys and values
let person = {
name:"John",
age:25,
city:"Chennai"
}

37.//Count properties
for(let key in person){
console.log(key, person[key]);
}

38.//Check salary property
let obj2 = {a:1,b:2,c:3};
console.log(Object.keys(obj).length);
let emp = {name:"Ram",salary:50000};
console.log("salary" in emp);
39.//Print only values
let obj = {name:"John",age:25,city:"Chennai"};
for(let key in obj){
console.log(obj[key]);
}

40.//Employee object
let employee = {
name:"Suman",
role:"Developer",
salary:50000,
department:"IT"
};

console.log(employee);



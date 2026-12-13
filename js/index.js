/*

//1. Personalized Greeting

var Name = window.prompt("What is your name?")
var Age = + window.prompt("What is your age?")
var dateOfBirth=(2026-Age)
console.log("Hello" ,Name+"!","You are" , Age, "years old","and you were born around",dateOfBirth )


//2. Currency Converter
var EGP=+window.prompt("enter pound in egp")
var USD= (EGP/47.22).toFixed(2)
var EUR=(EGP/54.35).toFixed(2)
var GBP=(EGP/61.95).toFixed(2)

console.log(EGP,"EGP","=","$"+USD,"USD,","€"+EUR,"EUR,","£"+GBP,"GBP")



//3. Even or Odd Checker
var num =+window.prompt("enter number please")
if(num%2==0){
console.log(num," is an even number")
}
else{
    console.log(num,"is an odd number")
}



//4. Time of Day Greeting
var hour = +window.prompt("Enter the hour (0-23)")
if(hour<0 || hour>23){
    console.log("only 0 to 23 plz")
}
else if (hour>=0 && hour<=11){
    console.log("Good morning!")
}
else if (hour>=12 && hour<=17){
    console.log("Good afternoon!")
}
else{
    console.log("Good evening!")
}


//5. Average Score Calculator
var sub1=+window.prompt("enter your score for first subject")
var sub2=+window.prompt("enter your score for second subject")
var sub3=+window.prompt("enter your score for third subject ")
var Average=((sub1+sub2+sub3)/3).toFixed(2)
console.log("Average:",Average+",","")
if (Average>=50){
console.log("Status: Pass")
}
else{
    console.log("Status: Fail")
}



//6. Simple Calculator
var num1 = +window.prompt("Enter first number");
var num2 = +window.prompt("Enter second number");
var operator = window.prompt("Enter operator (+, -, *, /)");

if (operator == "+") {
    console.log(num1, operator, num2, "=", num1 + num2);
}
else if (operator == "-") {
    console.log(num1, operator, num2, "=", num1 - num2);
}
else if (operator == "*") {
    console.log(num1, operator, num2, "=", num1 * num2);
}
else if (operator == "/") {
    console.log(num1, operator, num2, "=", num1 / num2);
}
else {
    console.log("Invalid operator");
}


//7. Multiplication Table
var num = +window.prompt("Enter number please");
var result = "";

for (var i = 1; i <= 10; i++) {
    result += num + " x " + i + " = " + (num * i);

    if (i < 10) {
        result += "\n";
    }
}
console.log(result);



//8. Even Numbers Printer
var i
for (i=2; i<=10 ; i+=2){
    console.log(i)
}



//9. Factorial Calculator
var result =1;

for (var i = 1; i <= 5; i++) {
    result *= i;
}

console.log(result);



//10. Smallest Integer Finder
var n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n);


//11. Value Swapper
var num1 = +window.prompt("Enter first number");
var num2 = +window.prompt("Enter second number");

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping:", "num1=" + num1 + ",", "num2=" + num2);




//12. Movie Access Checker
var age = +window.prompt("Enter your age:");
var hasTicket = window.prompt("Do you have a ticket? (yes/no)") ;

if (age >= 18 || hasTicket=="yes") {
  console.log("Access granted: true");
} else {
  console.log("Access granted: false");
}



//13. Largest Number Finder
var num1 = +window.prompt("ENter first number");
var num2 = +window.prompt("ENter second number");
var num3 = +window.prompt("ENter third number");

if (num1 >= num2 && num1 >= num3) {
  console.log("Largest number is:", num1);
}
else if (num2 >= num1 && num2 >= num3) {
  console.log("Largest number is:", num2);
}
else {
  console.log("Largest number is:", num3);
}


//14. Salary Calculator
var hours=+window.prompt("Enter worked hours")
var rate=+window.prompt("enter rate ")


if(hours<=40){
    var Regular=hours*rate
    var overtime=0
    var total=overtime+Regular
    console.log ("Regular:", "$"+Regular+",", "Overtime:" ,"$"+overtime+",", "Total:", "$"+total)


}
else{
     Regular=40*rate
     var overtime=(hours-40)*(1.5*rate)
      total=overtime+Regular
    console.log ("Regular:", "$"+Regular+",", "Overtime:" ,"$"+overtime+",", "Total:", "$"+total)
}




//15. BMI Calculator

var weight = +prompt("Enter your weight in kg:");
var height = +prompt("Enter your height in meters:");

var bmi = weight / (height * height);
bmi = bmi.toFixed(2);

if (bmi < 18.5) {
    console.log("BMI: " + bmi + " - Underweight");
}
else if (bmi < 25) {
    console.log("BMI: " + bmi + " - Normal weight");
}
else if (bmi < 30) {
    console.log("BMI: " + bmi + " - Overweight");
}
else {
    console.log("BMI: " + bmi + " - Obese");
}



//16. Shopping Cart Total
var purchase=+window.prompt("enter amount")
var tax=purchase*(10/100)
"Subtotal: $120, Tax: $12, Discount: $6, Final: $126"
if(purchase>100){
    var discount=purchase*(5/100)
    var final =purchase+(tax-discount)
    console.log("Subtotal:","$"+purchase+",", "Tax:","$"+tax+",","Discount:","$"+discount+",","Final:","$"+final)
}
else{
    discount=0
    var final =purchase+(tax-discount)
    console.log("Subtotal:","$"+purchase+",", "Tax:","$"+tax+",","Discount:","$"+discount+",","Final:","$"+final)
}




//17. ATM Simulator
var operation = +prompt("Choose operation: 1-Balance, 2-Withdraw, 3-Deposit");

var amount;
var currentBalance;

if (operation == 1) {
    currentBalance = +prompt("Enter current balance:");
    console.log("Your balance is: $" + currentBalance);
}
else if (operation == 2) {
    amount = +prompt("Enter amount to withdraw:");
    currentBalance = +prompt("Enter current balance:");

    currentBalance = currentBalance - amount;

    console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
}
else if (operation == 3) {
    amount = +prompt("Enter amount to deposit:");
    currentBalance = +prompt("Enter current balance:");

    currentBalance = currentBalance + amount;

    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
}
else {
    console.log("Invalid operation");
}



//18. FizzBuzz

for (var i = 1; i <= 100; i++) {

    if (i % 3 == 0 && i % 5 == 0) {
        console.log("FizzBuzz ");
    }
    else if (i % 3 == 0) {
        console.log("Fizz ");
    }
    else if (i % 5 == 0) {
        console.log("Buzz ");
    }
    else {
        console.log(i + " ");
    }

}



//19. Star Pattern Printer
var rows = +prompt("Enter number of rows:");
var result = "";

for (var i = 1; i <= rows; i++) {
    var stars = "";

    for (var j = 1; j <= i; j++) {
        stars += "*";
    }

    result += stars + "\n";
}
console.log(result.trim());




//20. Right Triangle Pattern Printer
var rows = +prompt("Enter number of rows:");
var result = "";

for (var i = 1; i <= rows; i++) {
    var line = "";

    for (var j = 1; j <= rows - i; j++) {
        line += " ";
    }

    for (var k = 1; k <= i; k++) {
        line += "*";
    }

    result += line + "\n";
}

console.log(result); 
*/

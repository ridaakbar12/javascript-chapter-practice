//chapter 1 Alert 
alert("Welcome to my website!");

//chapter 2 Variables for strings
var username = "Rida";
var usename = "Rida";
alert("Username is: " + username);

//chapter 3 Variables for numbers
var age = 20;
alert("Age is: " + age);

//chapter 4 Variable names legal and illegal
   //legal variable names
var userName = "Rida";
var user_age = 20;
var userName1 = "Rida";
var $userName = "Rida";
var _userName = "Rida";

//illegal variable names
//var 1userName = "Rida"; // start with a number
//var user-name = "Rida"; // contains a hyphen
//var user name = "Rida"; // contains a space
//var user@name = "Rida"; // contains a special character
//var user#name = "Rida"; // contains a special character

//chapter 5 Math expressions:Familiar operators
var num1 = 10;
var num2 = 5;
var sum = num1 + num2;
alert("The sum of " + num1 + " and " + num2 + " is: " + sum);

//chapter 6 Math expressions: Unfamiliar operators
var num1 = 10;
var num2 = 5;
var remainder = num1 % num2;
alert("The remainder of " + num1 + " divided by " + num2 + " is: " + remainder);

//chapter 7 Math expressions: Eliminating ambiguity
var result = 10 + 5 * 2;
alert("The result of 10 + 5 * 2 is: " + result);

//chapter 8 Concatenating text strings
var firstName = "Rida";
var lastName = "Akbar";
var fullName = firstName + " " + lastName;
alert("Full name is: " + fullName);

//chapter 9 Prompts

var name = prompt("your name" , "user name");
document.write("<font color='(20 , 20, 50, 22)' size='20'><b> Hello " + name + "! Welcome to my website.</b></font><br><br>");

//chapter 10 if statements
var age = prompt("Enter your age:");
if (age >= 18) {
    document.write("<font color='green' size='20'><b> You are eligible to vote.</b></font><br><br>");
} else {
    document.write("<font color='red' size='20'><b> You are not eligible to vote.</b></font><br><br>");
}

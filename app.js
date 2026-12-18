console.log("Hello World!\n==========\n");
console.log(
  "Follow the steps in the README.md file to complete the exercises:\n==========\n"
);

// Exercise 1
console.log("EXERCISE 1:\n==========\n");

const a = 20;
console.log(a);
const b = 4;
console.log(b);
const add = a + b;
console.log(add);
const minus = a - b;
console.log(minus);
const multiply = a * b;
console.log(multiply);
const dividing = a / b;
console.log(dividing);
const modulo = a % b;
console.log(modulo);
const power = a ** b;
console.log(power);

// Exercise 2
console.log("EXERCISE 2:\n==========\n");

let num = 11;
let str = "11";
let str2 = "eleven";
let isPresent = true;
let firstName = "Frodo";
let lastName = "Baggins";

// The + operator prioritizes string concatenation over addition
// whenever at least one operand is a string,
// automatically casting primitives like booleans and numbers to strings.

// What is the value of: num + str?
// "1111"
// What is the value of: num + str2?
// "11eleven"
// What is the value of: num + isPresent?
// When combining a number and a boolean with the + operator,
// the absence of a string triggers numeric addition rather than concatenation—
// implicitly converting the boolean into a number instead of a string.
// Boolean values are represented by 1 for true and 0 for false.
// True maps to 1, while false maps to 0.
// The database stores true values as 1 and false values as 0.
// 12
// What is the value of: firstName + num?
// "Frodo11"
// What is the value of: isPresent + str?
// A boolean expressed as a string reads as "true,"
// while being represented by a 1 when stored as an integer.
// "true11"
// What is the value of: firstName + lastName?
// "FrodoBaggins"

// Exercise 3
console.log("EXERCISE 3:\n==========\n");

let val = 5;
let str3 = "5";
let str4 = "five";
let isAwake = false;

// Loose inequality (!=) and strict inequality (!==)
// are boolean expressions that return true or false.

// What is the value of: val == str3?
// Using loose equality (==) instead of strict equality (===)
// allows type coercion, meaning a number and a string with the same value
// will evaluate to true.
// true
// What is the value of: val === str3?
// Using strict equality (===) instead of loose equality (==)
// prevents type coercion, meaning both the value and data type must match
// for the expression to evaluate to true.
// false
// What is the value of: !isAwake?
// The logical NOT (!) operator inverts (or flips) a boolean value to its opposite state.
// Since isAwake is false, !isAwake evaluates to true.
// true
// What is the value of: ("eleven" == str4 && val >= str3)?
// The logical AND (&&) operator requires both sides to evaluate to true.
// First, "eleven" == str4 compares two strings ("eleven" == "five"), which is false.
// Second, relational operators like >= always perform type coercion when comparing different types,
// converting str3 ("5") into the number 5 (5 >= 5), which is true.
// Because && requires both sides to be true (and short-circuits when the left side is false),
// the entire expression evaluates to false.
// false
// What is the value of: (!isAwake || isAwake)?
// In JavaScript, || checks the "truthiness" of its operands
// rather than returning a strict boolean, returning the first truthy value.
// Because isAwake is false, the logical NOT (!) operator inverts !isAwake to true.
// The logical OR (||) operator only requires at least one side to be true—
// and because the left side is already true, it short-circuits and immediately returns true.
// true
// What is the value of: 0 == false?
// Using loose equality (==) allows type coercion.
// When comparing a number and a boolean,
// JavaScript converts the boolean into its numeric equivalent—coercing false to 0.
// Since 0 equals 0, the expression evaluates to true.
// true
// What is the value of: 0 === false?
// Using strict equality (===) prevents type coercion,
// requiring both the value and data type to match.
// Because 0 is a number and false is a boolean, their types do not match,
// so the expression evaluates to false.
// false
// What is the value of: 0 != false?
// Using loose inequality (!=) allows type coercion before checking if values differ.
// JavaScript converts the boolean false into the number 0.
// Because 0 is equal to 0 (not unequal), the expression evaluates to false.
// false
// What is the value of 0 !== false?
// Using strict inequality (!==) prevents type coercion and
// checks whether the value or the data type differs.
// Because 0 is a number and false is a boolean, their data types do not match,
// so the expression evaluates to true.
// true

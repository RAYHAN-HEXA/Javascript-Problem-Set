// Practice Problem Description 01
// Scenario: You went to the supermarket to buy some oranges and apples. Calculate how much money the shopkeeper will return.

// Input Requirements:

// The first line of the input is the taka (money) you have.

// The second line is the cost of 1 kg of oranges and 1 kg of apples.
// Output Requirements:
// Print the result.
// Sample Data:
// Sample Input:
// 1000 (Money you have)
// 700 (Total cost)
// Sample Output:
// 300
// Solution:

var haveMoney = 1000;

var totalCoast = 700;

var returnMoney = haveMoney - totalCoast;

// console.log(returnMoney);

// Practice Problem Description 02
// Write a program to calculate the average marks of a student in the following five subjects:

// Mathematics

// Biology

// Chemistry

// Physics

// Bangla

// Input:

// The first line of the input contains the marks of the five subjects mentioned above, respectively.

// Output:

// Print the average marks of the student in 2 decimal places.

// Sample Input:
// 75.25 65 80 35.45 99.50

// Sample Output:
// 71.04


let numbers = "12 12 222 11 11 ";
let marks = numbers.split(" ").map(Number);

let avg = marks[0]+ marks[1]+ marks[2]+ marks[3]+ marks[4] /5;
console.log(avg.toFixed(2));

/*More Conditional Tests: You don’t have to limit the number of tests you create to 10. If you want to try more comparisons, write more tests. Have at least one True and one False result for each of the following:

• Tests for equality and inequality with strings

• Tests using the lower case function

• Numerical tests involving equality and inequality, greater than and less than, greater than or equal to, and less than or equal to

• Tests using "and" and "or" operators

• Test whether an item is in a array

• Test whether an item is not in a array
*/

let str :string = "program"
console.log("is str == Program ? i predict false")
str = str.toLowerCase();
console.log("is str == Program ? i predict true");
console.log(str == "program");


let num1 :number = 10;
let num2 :number = 20;

console.log("is num1 > num2 ? i predict false");    
console.log(num1>num2);

console.log("is num1 == num2 ? i predict false");
console.log(num1==num2);

console.log("Is num2 <= num1 ? i predict false");   
console.log(num2<=num1);

console.log("is num2 >= num1 ? i predict true");
console.log(num2>=num1);

console.log("is num1 < num2 and num1 == 10 ? i predict true");  
console.log(num1<num2 && num1==10);

console.log("is num2 == 20 || num2 >= num2? i predict true")
console.log(num2==20 || num2>=num2);


let arr :string[] = ["apple","banana","mango"];
console.log("is apple in arr ? i predict true");
console.log(arr.includes("apple"));

console.log("is length of array 4? i predict false")
console.log(arr.length == 4);

console.log("is orange not in arr ? i predict true");
console.log(!arr.includes("orange"))
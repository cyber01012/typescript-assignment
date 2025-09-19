/*More Guests: You just found a bigger dinner table, so now more space is
available. Think of three more guests to invite to dinner.

• Start with your program from Exercise 15. Add a print statement to the end of your program informing people that you found a
bigger dinner table.

• Add one new guest to the beginning of your array.

• Add one new guest to the middle of your array.
• Use append() to add one new guest to the end of your list.
• Print a new set of invitation messages, one for each person in your list.*/

let guest1 :string[] = ["amna","asad","ayesha"];
console.log("unfortunately, "+ guest1[2] +" cant make it to dinner");
console.log("new guest list:")
guest1[2] = "ahmed"
for (let i=0;i<guest1.length;i++){
console.log( `u are invited ${guest1[i]}`)}

console.log("Good news! We found a bigger dinner table.");
 guest1.unshift("suhaima");
 guest1.splice(1,0,"hira")
 guest1.push("saba")
    for (let i=0;i<guest1.length;i++){
    console.log( `u are invited ${guest1[i]}`)}
    
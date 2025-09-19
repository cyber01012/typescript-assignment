/* Great Magicians: Start with a copy of your program from Exercise 39.
Write a function called make_great() that modifies the array of magicians by adding
the phrase the Great to each magician’s name. Call show_magicians() to
see that the list has actually been modified.

*/

let magicians :string[] = ["David Copperfield","Criss Angel","Piff the Magic Dragon"];
function show_magicians(magician:string[]) :void{
    magician.forEach((name )=>{
console.log(name)
    })
}

show_magicians(magicians);

function make_great(magician :string[]) :string[]{
    
return magician.map(name => "The Great " + name);
}

console.log(make_great(magicians));
/* Unchanged Magicians: Start with your work from Exercise 40. Call the
function make_great() with a copy of the array of magicians’ names. Because the
original array will be unchanged, return the new array and store it in a separate array.
Call show_magicians() with each array to show that you have one array of the original
names and one array with the Great added to each magician’s name.
*/



let magicians :string[] = ["David Copperfield","Criss Angel","Piff the Magic Dragon"];
let magiciansCopy :string[] = ["David Copperfield","Criss Angel","Piff the Magic Dragon"];

function show_magicians(magician:string[]) :void{
    magician.forEach((name )=>{
console.log(name)
    })
}

show_magicians(magicians);
show_magicians(magiciansCopy);


function make_great(magician :string[]) :string[]{
    
let newarray :string[] = magician.map(name => "The Great " + name);
return newarray;
}

let greatmagic :string[] = (make_great(magiciansCopy));
show_magicians(greatmagic);
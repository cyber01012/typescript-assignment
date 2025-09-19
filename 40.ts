/*Magicians: Make a array of magician’s names. Pass the array to a function
called show_magicians(), which prints the name of each magician in the array.

*/

let magicians :string[] = ["David Copperfield","Criss Angel","Piff the Magic Dragon"];
function show_magicians(magician:string[]) :void{
    magician.forEach((name )=>{
console.log(name)
    })
}

show_magicians(magicians);
/* Seeing the World: Think of at least five places in the world you’d like to visit.

• Store the locations in a array. Make sure the array is not in alphabetical order.

• Print your array in its original order.

• Print your array in alphabetical order without modifying the actual list.

• Show that your array is still in its original order by printing it.

• Print your array in reverse alphabetical order without changing the order of the original list.

• Show that your array is still in its original order by printing it again.

• Reverse the order of your list. Print the array to show that its
order has changed.

• Reverse the order of your list again. Print the list to show it’s back to its original order.

• Sort your array so it’s stored in alphabetical order. Print the array to show that its order has been changed.

• Sort to change your array so it’s stored in reverse alphabetical order. Print the list to show that its order has changed.*/

let places  :string[] = ["france","italy","germany","spain","japan"];
console.log(places);
//The spread operator ... is used to unpack (spread out) the elements of an array or object into another array/object.
//It makes copies of elements instead of keeping the same reference (shallow copy).
let sorted_places = [...places].sort();
console.log(sorted_places);
console.log(places);
let reversed = [...sorted_places].reverse();
console.log(reversed);
console.log(places);
places.reverse();   
console.log(places);
places.reverse();
console.log(places);
console.log(places.sort());
console.log(places.sort().reverse());
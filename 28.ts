/* Favorite Fruit: Make a array of your favorite fruits, and then write a series of independent if statements that check for certain fruits in your array.

• Make a array of your three favorite fruits and call it favorite_fruits.

• Write five if statements. Each should check whether a certain kind of fruit is in your array. If the fruit is in your array, the if block should print a statement,
such as You really like bananas!
*/

let fav_fruits :string[] = ["Mango", "Apple", "Banana"];
if(fav_fruits.includes("Mango")){
    console.log("You really like Mangoes!");
}

else if(fav_fruits.includes("grapes")){ 
    console.log("grapes are not included in the array")
}

else if(fav_fruits.includes("Apple")){
    console.log("You really like Apples!");
}

else if(fav_fruits.includes("Banana")){
    console.log("You really like Bananas!");
}

else if(fav_fruits.includes("Pineapple")){
    console.log("Pineapple is not included in the array");}


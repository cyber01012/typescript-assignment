/* Album: Write a function called make_album() that builds a Object
describing a music album. The function should take in an artist name and an
album title, and it should return a Object containing these two pieces of
information. Use the function to make three dictionaries representing different
albums. Print each return value to show that Objects are storing the
album information correctly.
Add an optional parameter to make_album() that allows you to store the
number of tracks on an album. If the calling line includes a value for the number
of tracks, add that value to the album’s Object. Make at least one new
function call that includes the number of tracks on an album.
*/

function make_album(name :string, title :string, tracks? :number) :Object{
    return {
        artistName : name,
        Title : title,
        track : tracks
    }
}

console.log(make_album("selena gomez","revival"))
console.log(make_album("taylor swift","1989"))
console.log(make_album("lauv","how i'm feeling"))
console.log(make_album("5 seconds of summer","5sos5",12))
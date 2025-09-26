const prompt = require("prompt-sync")();

let people = ["Greg", "Mary", "Devon", "James"];

//print all names on the people list
for(let i = 0; i < people.length; i++)
{
    console.log(people[i]);
}

//remove greg from array
people.splice(0, 1);
console.log(people);

//remove james from array
people.splice(2, 1);
console.log(people);

//add matt to front of array
people.splice(0, 0, "Matt");
console.log(people);

//add Caleb to end of array
people.push("Caleb");
console.log(people);

//copies array without Mary and Matt
let peopleToExclude = ["Mary", "Matt"];
let newPeople = people.filter(person => !peopleToExclude.includes(person));
console.log(`New Array: ${newPeople.join(", ")}`);

//give index of Mary
console.log(people.indexOf("Mary"));

//give index of Foo (doesnt exist, should return -1)
console.log(people.indexOf("Foo"));

//revert people to original, remove devon, and add elizabath and artie
people = ["Greg", "Mary", "Devon", "James"];
people.splice(2, 1);
people.splice(2, 0, "Elizabeth");
people.splice(3, 0, "Artie");

console.log(people);

//concat people string with bob
let withBob = people.join("Bob");
console.log(withBob);
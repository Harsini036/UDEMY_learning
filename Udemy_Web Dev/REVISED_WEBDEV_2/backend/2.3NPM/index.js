//var generateName = require("sillyname");
import generateName from "sillyname";
import superhero from "superheroes";
var sillyname = generateName();
var heroName = superhero.random();
console.log('my name is '+sillyname);
console.log(`I am ${heroName}`);
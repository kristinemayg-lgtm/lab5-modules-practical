import multiply, {add, subtract} from './mathModule.js';
import {toUpperCase, toLowerCase} from './stringModule.js';
import {findMax, reverseArray} from './arrayModule.js';

const numbers = [10, 5, 8, 20, 3];
const multiplier = 4;

const maxNumber = findMax(numbers);
const multiplied = multiply(maxNumber, multiplier);
const result = toUpperCase(multiplied.toString());


console.log('Add: ', add(10, 20));
console.log('Subtract: ', subtract(30, 15));
console.log('Uppercase: ', toUpperCase("javascript"));
console.log('Lowercase: ', toLowerCase("MODULES"));
console.log('Multiply: ', multiply(5, 6));
console.log('Find Max: ', findMax([3, 1, 4, 1, 5, 9, 2, 6, 5]));
console.log('Reverse Array: ', reverseArray([1, 2, 3, 4, 5]));
import { addAndLogUpper } from './mathModule.js';
addAndLogUpper(7, 8);

console.log("Max Number: ", maxNumber);
console.log("Multiplied Result: ", multiplied);
console.log("Final Result in Uppercase: ", result);
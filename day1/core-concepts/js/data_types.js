
// ## 4. JavaScript Data Types


// Primitive types:

// 1. Number
// 2. String
// 3. Boolean
// 4. Undefined
// 5. Null
// 6. BigInt
// 7. Symbol

// Non-primitive types:

// 8. Object
// 9. Array
// 10. Function
// 11. Date
// 12. Map
// 13. Set

// Questions:

// 1. Are primitive values mutable or immutable?
// 2. Are objects mutable?
// 3. What is the difference between `Number` and `BigInt`?
// 4. Can you mix BigInt and Number in arithmetic operations?
// 5. What is a Symbol?
// 6. Are two Symbols with the same description equal?
// 7. What is the difference between an array and an object?
// 8. How do you check whether a value is an array?
// 9. What is `Array.isArray()`?
// 10. What is the difference between `null` and an empty object?
// 11. What is the difference between an empty string and undefined?
// 12. What is the difference between `0`, `false`, `null` and `undefined`?
// 13. What are truthy and falsy values?
// 14. Name all JavaScript falsy values.
// 15. Is an empty array truthy or falsy?
// 16. Is an empty object truthy or falsy?
// 17. What is the difference between `==` and `===`?
// 18. What is the difference between `Object.is()` and `===`?
// 19. What is the difference between `NaN === NaN` and `Object.is(NaN, NaN)`?
// 20. What is the difference between `typeof` and `instanceof`?

// ## 5. JavaScript Output-Based Questions


// Q1. var hoisting

// ```javascript
// console.log(a);
// var a = 10;
// console.log(a);
// ```

// Q2. let temporal dead zone

// ```javascript
// console.log(a);
// let a = 10;
// ```

// Q3. Block scope

// ```javascript
// {
//     var a = 10;
//     let b = 20;
// }

// console.log(a);
// console.log(b);
// ```

// Q4. const and objects

// ```javascript
// const user = {
//     name: "Alex"
// };

// user.name = "John";

// console.log(user.name);
// ```

// Q5. Const reassignment

// ```javascript
// const arr = [1, 2, 3];

// arr.push(4);

// console.log(arr);

// arr = [5, 6];
// ```

// Q6. Variable shadowing

// ```javascript
// let x = 10;

// function test() {
//     let x = 20;
//     console.log(x);
// }

// test();

// console.log(x);
// ```

// Q7. typeof behaviour

// ```javascript
// console.log(typeof null);
// console.log(typeof undefined);
// console.log(typeof []);
// console.log(typeof {});
// console.log(typeof NaN);
// ```

// Q8. Type coercion

// ```javascript
// console.log("5" + 2);
// console.log("5" - 2);
// console.log(true + 1);
// console.log(false + "1");
// console.log(null + 1);
// ```

// Q9. Equality

// ```javascript
// console.log(5 == "5");
// console.log(5 === "5");
// console.log(null == undefined);
// console.log(null === undefined);
// ```

// Q10. Truthy and falsy

// ```javascript
// console.log(Boolean([]));
// console.log(Boolean({}));
// console.log(Boolean(""));
// console.log(Boolean("0"));
// console.log(Boolean(0));
// ```

// ## 6. JavaScript Coding Questions

// 1. Declare variables using `var`, `let` and `const`.
// 2. Demonstrate function scope versus block scope.
// 3. Write a function demonstrating lexical scope.
// 4. Demonstrate variable shadowing.
// 5. Write a program to identify the data type of different values.
// 6. Write a function to check whether a value is an array.
// 7. Write a function to check whether a value is `NaN`.
// 8. Write a function to identify truthy and falsy values.
// 9. Convert a string into a number using three different approaches.
// 10. Convert a number into a string.
// 11. Demonstrate primitive assignment versus object reference assignment.
// 12. Demonstrate how `const` works with arrays and objects.
// 13. Write a function that accepts different data types and handles them appropriately.
// 14. Write a program demonstrating implicit type coercion.
// 15. Write a program demonstrating explicit type conversion.

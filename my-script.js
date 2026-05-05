'use strict';

// const numbers = [1, 2, 3, 4, 5];
// const double = numbers.map( number => number * 2 );
// console.log(double);

// const numbers = [1, 2, 3, 4, 5];

// const triple = numbers.filter(number => number > 2).map(number=> number * 3);
// console.log(triple);


const numbers = [10, 15, 20, 25, 30];
const task = numbers.filter(number => number % 10 === 0).map(number => number - 5);
console.log(task);


const users = [
  { name: "John", age: 17 },
  { name: "Anna", age: 22 },
  { name: "Mike", age: 30 }
];

const adults = users.filter(user => user.age >= 18).map(user => user.name);
console.log(adults);

const products = [
  { name: "Phone", price: 500 },
  { name: "Laptop", price: 1500 },
  { name: "Mouse", price: 20 }
];

const nameProduct = products.filter(product => product.price > 100).map(product=> product.name);
console.log(nameProduct);

// ==========================================
// TESTLEAF - WEEK 1 HOME ASSIGNMENT
// Topic: Difference between var, let and const
// ==========================================


// 1. VARIABLE DECLARATION

console.log("===== 1. VARIABLE DECLARATION =====");

var a = 10;
let b = 20;
const c = 30;

console.log("var a =", a);
console.log("let b =", b);
console.log("const c =", c);


// 2. RE-DECLARATION

console.log("\n===== 2. RE-DECLARATION =====");

// var allows re-declaration
var x = 10;
var x = 20;

console.log("var x =", x);

// let does not allow re-declaration
let y = 10;
// let y = 20; // SyntaxError

console.log("let y =", y);

// const does not allow re-declaration
const z = 30;
// const z = 40; // SyntaxError

console.log("const z =", z);


// 3. RE-ASSIGNMENT

console.log("\n===== 3. RE-ASSIGNMENT =====");

// var allows re-assignment
var num1 = 10;
num1 = 20;

console.log("var num1 =", num1);

// let allows re-assignment
let num2 = 30;
num2 = 40;

console.log("let num2 =", num2);

// const does not allow re-assignment
const num3 = 50;
// num3 = 60; // TypeError

console.log("const num3 =", num3);


// 4. SCOPE (BLOCK SCOPE AND FUNCTION SCOPE)

console.log("\n===== 4. SCOPE =====");

// Block scope
{
    var blockVar = 100;
    let blockLet = 200;
    const blockConst = 300;
}

console.log("var outside block =", blockVar);

// let and const cannot be accessed outside the block
// console.log(blockLet);   // ReferenceError
// console.log(blockConst); // ReferenceError


// Function scope
function testScope() {
    var functionVar = 1000;
    let functionLet = 2000;
    const functionConst = 3000;

    console.log("var inside function =", functionVar);
    console.log("let inside function =", functionLet);
    console.log("const inside function =", functionConst);
}

testScope();

// Function variables cannot be accessed outside the function
// console.log(functionVar); // ReferenceError
// console.log(functionLet); // ReferenceError
// console.log(functionConst); // ReferenceError


// 5. HOISTING

console.log("\n===== 5. HOISTING =====");

// var hoisting
console.log("var before declaration =", hoistedVar);

var hoistedVar = 10;

// let hoisting
// console.log(hoistedLet); // ReferenceError

let hoistedLet = 20;

// const hoisting
// console.log(hoistedConst); // ReferenceError

const hoistedConst = 30;

console.log("let after declaration =", hoistedLet);
console.log("const after declaration =", hoistedConst);


// 6. FINAL OBSERVATIONS

console.log("\n===== 6. FINAL OBSERVATIONS =====");

console.log("1. var is function-scoped.");
console.log("2. let is block-scoped.");
console.log("3. const is block-scoped.");

console.log("4. var allows re-declaration.");
console.log("5. let does not allow re-declaration in the same scope.");
console.log("6. const does not allow re-declaration in the same scope.");

console.log("7. var allows re-assignment.");
console.log("8. let allows re-assignment.");
console.log("9. const does not allow re-assignment.");

console.log("10. var is initialized with undefined during hoisting.");
console.log("11. let and const cannot be accessed before declaration.");



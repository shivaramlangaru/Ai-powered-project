// Data for AI-Powered Code Learning and Debugging Assistant

const exercises = {
    beginner: [
        {
            problem: "Write a program that prints 'Hello, World!' to the console.",
            solution: "console.log('Hello, World!');",
            hint: "Use the console.log() function to output text."
        },
        {
            problem: "Create a variable called 'name' and assign it your name, then print it.",
            solution: "let name = 'Your Name';\nconsole.log(name);",
            hint: "Use let or const to declare a variable."
        },
        {
            problem: "Write a program that adds two numbers: 5 and 3, and prints the result.",
            solution: "let sum = 5 + 3;\nconsole.log(sum);",
            hint: "Use the + operator for addition."
        }
    ],
    intermediate: [
        {
            problem: "Write a function that takes two numbers as parameters and returns their sum.",
            solution: "function add(a, b) {\n    return a + b;\n}\nconsole.log(add(5, 3));",
            hint: "Define a function using the function keyword."
        },
        {
            problem: "Create an array of numbers [1, 2, 3, 4, 5] and print each element using a loop.",
            solution: "let numbers = [1, 2, 3, 4, 5];\nfor (let num of numbers) {\n    console.log(num);\n}",
            hint: "Use a for...of loop to iterate over arrays."
        },
        {
            problem: "Write a program that checks if a number is even or odd.",
            solution: "function isEven(num) {\n    return num % 2 === 0;\n}\nconsole.log(isEven(4)); // true",
            hint: "Use the modulo operator (%) to check divisibility by 2."
        }
    ],
    advanced: [
        {
            problem: "Implement a function that reverses a string.",
            solution: "function reverseString(str) {\n    return str.split('').reverse().join('');\n}\nconsole.log(reverseString('hello'));",
            hint: "Use split(), reverse(), and join() methods."
        },
        {
            problem: "Write a program that finds the maximum number in an array.",
            solution: "function findMax(arr) {\n    return Math.max(...arr);\n}\nconsole.log(findMax([1, 5, 3, 9, 2]));",
            hint: "Use the spread operator with Math.max()."
        },
        {
            problem: "Create a class for a simple bank account with deposit and withdraw methods.",
            solution: "class BankAccount {\n    constructor(balance = 0) {\n        this.balance = balance;\n    }\n    deposit(amount) {\n        this.balance += amount;\n    }\n    withdraw(amount) {\n        if (amount <= this.balance) {\n            this.balance -= amount;\n        }\n    }\n}",
            hint: "Use class syntax with constructor and methods."
        }
    ]
};

const tutorials = {
    variables: [
        "Step 1: Variables are containers for storing data values. In JavaScript, you can declare variables using var, let, or const.",
        "Step 2: let allows you to declare variables that can be reassigned. Example: let name = 'John';",
        "Step 3: const is used for variables that should not be reassigned. Example: const PI = 3.14;",
        "Step 4: Data types include strings, numbers, booleans, arrays, and objects.",
        "Step 5: Practice: Declare a variable for your age and log it to the console."
    ],
    loops: [
        "Step 1: Loops allow you to execute code repeatedly. The for loop is commonly used.",
        "Step 2: Syntax: for (initialization; condition; increment) { code block }",
        "Step 3: Example: for (let i = 0; i < 5; i++) { console.log(i); }",
        "Step 4: The while loop executes as long as a condition is true.",
        "Step 5: Example: let i = 0; while (i < 5) { console.log(i); i++; }",
        "Step 6: Practice: Use a loop to print numbers from 1 to 10."
    ],
    functions: [
        "Step 1: Functions are blocks of code designed to perform a particular task.",
        "Step 2: Syntax: function functionName(parameters) { code to execute }",
        "Step 3: Example: function greet(name) { return 'Hello, ' + name; }",
        "Step 4: Functions can be called by their name followed by parentheses.",
        "Step 5: Example: console.log(greet('Alice'));",
        "Step 6: Practice: Write a function that calculates the square of a number."
    ],
    arrays: [
        "Step 1: Arrays are used to store multiple values in a single variable.",
        "Step 2: Syntax: let arrayName = [item1, item2, item3];",
        "Step 3: Example: let fruits = ['apple', 'banana', 'orange'];",
        "Step 4: Access elements using index: fruits[0] returns 'apple'",
        "Step 5: Common methods: push() to add, pop() to remove, length for size.",
        "Step 6: Practice: Create an array of your favorite colors and log the second one."
    ]
};
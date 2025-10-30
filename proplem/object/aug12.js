//1.Vinita Gupta(JSR-Sop) —Create an object named "book" with properties title, author, and pages.Assign suitable values.


// let book = {
//     tittel: "Maths",
//     size: "A4",
//     page: 200
// }
// console.log(book);




//====================================================================================
//2.Given the following object, identify which items are properties and which is a method:

// let book = {
//     tittel: "Maths",
//     size: "A4",
//     page: 200
// }

// let describe = function() {}
// console.log(book);


//====================================================================================
//Given the following object, identify which items are properties and which is a method:

// let phone = {
//     brand: "TechOne",
//     model: "X200",
//     call: function() {}
// };


//  brand and modale are properties
//  call function(){} method



//====================================================================================
// Write an object "movie" that contains exactly 2 properties and 2 methods (use empty function placeholders).


// let movie = {
//     name: "Padmavat",
//     releaseyear: 2023,
//     greet: function() {},
//     greet1: function() {}

// }
// console.log(movie);


//====================================================================================
// Explain why the following is a valid object and what each key-value represents:

// let box = {
//     width: 100,
//     height: 50,
//     open: function() {}
// };


// because ofinthis object each kye valuehave paire andmethod have name ;



// //====================================================================================
// // Explain why the following is a valid object and what each key-value represents:

// let car = {
//     brand: "ANUAL LX",
//     modal: "Farari ",
//     year: 2025
// };



// //====================================================================================
// // Fix the error in this object:


// let phone = {
//     brand: "Nokia",
//     model: "3310",
//     call: function() {}
// }
// console.log(phone);





//====================================================================================
// Which of the following is correctly written? 

// let x = {
//     one: 1,
//     two: 2
// }
// console.log(x);


// //====================================================================================
// //Write an object movie with two properties and one method. Ensure all syntax rules are followed


// let movie = {
//     name: "Padmavat",
//     releaseyear: 2023,
//     greet: function() {},

// }
// console.log(movie);



//====================================================================================
//Create an object "laptop" with properties brand, model, and price. Then use dot notation to access the value of brand and store it in a variable x.



// let laptop = {
//     Brand: "apple",
//     Modal: "2023Xl",
//     Year: 2023,

// }
// console.log(laptop.Brand);

//====================================================================================
//Add a new property "color" with value "silver" to the "laptop" object using dot notation.

// let laptop = {
//     Brand: "apple",
//     Modal: "2023Xl",
//     Year: 2023,

// }
// laptop.colure = "silver"
// console.log(laptop);

//====================================================================================
//Add a new property "color" with value "silver" to the "laptop" object using dot notation.

// let laptop = {
//     Brand: "apple",
//     Modal: "2023Xl",
//     Year: 2023,
//     price: 99999,

// }
// laptop.colure = "silver"
// console.log(laptop.price);


//====================================================================================
//Add a new property "color" with value "silver" to the "laptop" object using dot notation.

// let laptop = {
//     Brand: "apple",
//     Modal: "2023Xl",
//     Year: 2023,
//     price: 99999,

//     greet: function() {}

// }
// laptop.colure = "silver"
// console.log(laptop);



//====================================================================================


// let laptop = {
//     Brand: "apple",
//     Modal: "2023Xl",
//     Year: 2023,
//     price: 99999,

//     greet: function() {}

// }
// laptop.colure = "silver"
// console.log(laptop["Modal"]);


//====================================================================================

// let laptop = {
//     Brand: "apple",
//     Modal: "2023Xl",
//     Year: 2023,
//     price: 99999,

//     greet: function() {}

// }
// laptop.colure = "silver"
// console.log(laptop["Modal"]);


//====================================================================================



//Which of the following is/are the correct way to call a method inside an object? 
//B. object.method()   correct ans


//====================================================================================
// seconds Questions
//====================================================================================
//1.Create an object "car" using new Object() and add a property brand with value "Toyota".

// car = new Object();
// car.brand = "Toyota";
// console.log(car);

//====================================================================================
//2. Add a method "start" to the "car" object that logs "Starting..." to the console.

// car = new Object();
// car.brand = "Toyota";
// car.start = function() {
//     console.log("starting ");

// }
// car.start();


//====================================================================================
//3.Which of the following creates the same object as: let user = new Object(); user.name = "John";?

// user = new Object();
// user.name = "John";
// console.log(user);


//====================================================================================
//4.What will be the type of variable x after the following code?


// let x = new Object(); // Object  
// console.log(typeof x);




// //====================================================================================
//5.Explain what the following code does

// let book = new Object();
// book.title = "JavaScript 101";
// book.read = function() {
//     console.log("Reading...");
// };
// book.read();


// //====================================================================================
//6.What will be the output of the following code?

let car = {
    brand: "Toyota",
    year: 2021,
    start: function() {
        console.log("Car started"); // output is given ans key= brend,year,start
    }
};

for (let key in car) {
    console.log(key);
}


// //====================================================================================
//7.Fill in the blanks to access both keys and values using a for-in loop.

// let book = {
//     title: "The Alchemist",
//     author: "Paulo Coelho"
// }

// for (let key in book) {
//     console.log(key + ": " + book[key]);
// }


// // //====================================================================================
// //8.True or False: In a for-in loop, we must use bracket notation like object[key] to get the value.

// let book = {
//     title: "The Alchemist", // yes it is correct
//     author: "Paulo Coelho"
// }

// for (let key in book) {
//     console.log(key + ": " + book[key]);
// }


// //====================================================================================
//8.Why do we not use dot notation like object.key inside a for-in loop?



// let book = {
//     title: "The Alchemist",
//     author: "Paulo Coelho"
// }

// for (let key in book) {
//     console.log(key + ": " + book[key]);
// }
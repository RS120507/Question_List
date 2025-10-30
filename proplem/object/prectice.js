// object


// ============================================
// 1.create

// let user = {
//     name: "Reeti",
//     age: 18,
// };

// user.email = "reetisingh@navgurukul.org";
// console.log(user);
// =============================================================
// 2. Read


// let user = {
//     name: "Reeti",
//     age: 18,
// };

// user.email = "reetisingh@navgurukul.org";
// console.log(user);
// console.log(user.name);
// console.log(user["age"]);
// ============================================================
//  3 =update


// let user = {
//     name: "Reeti",
//     age: 18,
// };

// user.email = "reetisingh@navgurukul.org";
// user.age = 22;
// user.name = "Reeti Singh";
// console.log(user);
// ====================================================================
// 4 Delete
// let user = {
//     name: "Reeti",
//     age: 18,
// };

// delete user.email;
// user.age = 22;
// user.name = "Reeti Singh";
// console.log(user);




// ========================================================
//     const mysym = Symbol("key1")
// const jsUser = {
//     name: "priyanka",
//     "full name": "Reeti Singh",
//     [mysym]: "addition",
//     age: 18,
//     location: "korba",
//     email: "priyanka@google.com",
//     isloggedIn: false,
//     lastloginDay: ["monday,saturday"],


// }

// // console.log(jsUser["full name"]);
// // console.log(typeof jsUser[mysym]);
// // console.log(jsUser);

// jsUser.email = "priyanka@chatgpt.com";
// // Object.freeze(jsUser);
// jsUser.email = "priyanka@microsoft.com";

//this is giving undefined
// ============================================================================

// jsUser.greeting = function() {
//     console.log("Hello JS user");

// }
// console.log(jsUser.greeting); 


// this is giving error
// ======================================================================================


// jsUser.greeting = function() {
//     console.log("Hello JS user");

// }
// console.log(jsUser.greeting());
// ==================================================================================
// function anonymous
// ================================================
// jsUser.greeting = function() {
//     console.log("Hello JS user");

// }
// console.log(jsUser.greeting);
// ==============================================
// jsUser.greeting = function() {
//     console.log("Hello JS user");
// };

// jsUser.greetingtwo = function() {
//     console.log(`Hello JS user, ${this.name}`);
// };

// jsUser.greeting();
// jsUser.greetingtwo();

// ==================================================================================

// // 2 task  

// const user = {
//     fiistName: 'Reerti',
//     LasnName: 'Singh',
//     age: 18,
//     education: "12th passout",
//     city: 'korba '

// }
// ====================================================================
// second day
// =======================================
// 1.Questions


// let userDetais = {
//     name: "chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",
// }
// console.log(userDetais.name);
// ================================================
// 2.Questions = update

// let userDetais = {
//     name: "chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",
// }
// userDetais.age = "I am 22 old"
// console.log(userDetais.age);
// =======================================================

// // 3. Questions =

// let userDetais = {
//     name: "chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",
// }
// userDetais.state = "Banglore";
// console.log(userDetais);
// ======================================================================
// // 4. Questions 

// let userDetais = {
//     name: "chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",
// }
// userDetais.state = "Banglore";
// delete userDetais.DOB;
// console.log(userDetais);
// =============================================================// 
// // 5. Questions 

// let userDetais = {
//     name: "chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",
// }
// userDetais.state = "Banglore";
// delete userDetais.DOB;
// userDetais.email = "chanchala@example.com";
// console.log(userDetais);




// =========================================================

// 3 task
// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",

// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]
// ================================================
// // 1 Question = output = Chanchala, 
// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",

// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]


// console.log(userDetails[0].name);
// ===================================================================

// 2 Question = I am 22 old;

// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",

// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]


// console.log("I am " + userDetails[0].age + " old ");
// ==========================================================
// // 3 Question = delhi =Banglore
// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",

// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]

// userDetails[0].state = "Banglore";


// console.log(userDetails[0].state);
// ========================================================================
// // 4 Question = delete 
// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",


// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]

// userDetails[0].state = "Banglore";
// delete userDetails[0].DOB;


// console.log(userDetails);
// =======================================================================


// // 5Q uestion = add 

// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",


// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]

// userDetails[0].state = "Banglore";
// delete userDetails[0].DOB;
// userDetails[0].email = "chanchala@example.com";



// console.log(userDetails);
// =================================================================================
// // new Qeustion 1

// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",


// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]

// console.log(userDetails[1].name);
// console.log(userDetails[1].state);
// ====================================================
// new Qeustion 2

// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",


// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]
// userDetails[0].state = "Banglore";

// console.log(userDetails[0].state);

// =========================================

// / new Qeustion 3 = 22,20

// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",


// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]


// let a = [];

// for (let i = 0; i < userDetails.length; i++) {
//     if (userDetails[i].age < 30) {
//         a.push(userDetails[i].age);

//     }
// }
// console.log(a);

// ============================================================================================================
// ============================================================================================================
//  new Qeustion 4 = average

// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",


// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]

// // console.log(userDetails[1].name);
// // console.log(userDetails[1].state);

// let a = [];
// let b = 0;

// for (let i = 0; i < userDetails.length; i++) {
//     if (userDetails[i].age < 30) {
//         b += userDetails[i].age;
//         a.push(userDetails[i].age);

//     }
// }
// b = b / 2;
// console.log(b);
// =================================================================
// //  new Qeustion 4 = remove ram

// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",


// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]

// delete userDetails[2].name;
// console.log(userDetails);
// ============================================================================
//  new Qeustion  = 

// let userDetails = [{
//     name: "Chanchala",
//     age: 22,
//     state: "Delhi",
//     DOB: "22 jule 2003",


// }, {
//     name: "Reeti",
//     age: 20,
//     state: "Mumbaii",
// }, {
//     name: "Ram",
//     age: 50,
//     state: "UP,"

// }, ]
// for (let i = 0; i < userDetails.length; i++) {
//     if (userDetails[i].age < 30) {
//         a.push(userDetails[i].age);
//     }
// }
// console.log(userDetails);



// let a = [1, 2, , 3, 4];
// for (let i = 0; i < a.length; i++) {
//     let b = 0;
//     if (a[i] == 2) {
//         console.log(b);

//     }
//}
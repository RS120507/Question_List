// //7.Remove the first element from an array using shift().



// let arr = ["banana", "apple", "papaya ", "grape "];
// let result = arr.shift();
// console.log(result);
// console.log(arr);



//6. Create a function that takes a list and adds a new element to it.
// let person = {
//     nam: "Reeti Singh",
//     age: 19,
//     city: "Korba"
// }
// person.age = 25;
// person.distric = "korba";
// for (let key in person) {
//     console.log(person[key]);

// }




function countsubbarray(a) {
    let count1 = 0;
    let count2 = 0;
    let result = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] === 0) {
            count1++;
        } else {
            count2++;
        }
    }
    if (count1 === count2) {
        result = count1 * 2;
    } else if (count1 < count2) {
        result = count1 * 2;
    } else {
        result = count2 * 2;
    }
    return result;
}
console.log(countsubbarray([0, 0, 1, 1, 1]));
console.log(countsubbarray([0, 1, 0, 1, 0, 1, 0, 1]));
console.log(countsubbarray([0, 1, 0, 1, 0, 1, 0, 1]));
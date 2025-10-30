let roman = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000
};
let a = "MCMIV";
let integer = 0;
for (let j = 0; j < a.length; j++) {

    if (roman[a[j + 1]] > roman[a[j]]) {
        integer = integer - roman[a[j]];
    } else {
        integer = integer + roman[a[j]];
    }
}
console.log(integer);



// let arr = [1, 10, 100, 2];
// let a = arr.sort();
// console.log(a);
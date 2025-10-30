// let year=2024;

// if(year%4==0&&year%100!=0){
// console.log("leap year");
// }else if(year%400==0){
//     console.log("leap year");
// }else{
//     console.log("not leap year");
// }




let arr = [1, 2, 2, 3,3,4, 1];
let unique = 0;

for (let i = 0; i < arr.length; i++) {
    unique ^= arr[i];  // XOR operation
}

console.log("Unique Number:", unique);

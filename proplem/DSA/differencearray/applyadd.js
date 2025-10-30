// // let arr= [1,2,3,4,5,6,7,8,9,0]

// // Add 5 to range [1,3]
// // Add 2 to range [2,4]
// // let start=0;
// // let diff=[];
// // for(let i =0;i<arr.length;i++){
// //     start=arr[i]-start;
// //     diff.push(start);
// //     start=arr[i];

// // }
// // console.log(diff);

// // for(let j=0;j<diff.length;i++){

// // }
// // [0, 5, 7, 7, 2]






// // start array
// const initialArr = [23,56,67,90,57];
// const n = initialArr.length;


// // index 0 base।
// //opration list we have to apply it (start, end, value)

// const operationsList = [
//     [1, 3, 5],
//     [2, 3, -3],   
//     [0, 2, 10]   
// ];

// //1. meke difference array
// const diffArray = new Array(n + 1).fill(0);

// //  2: updationn appy array
// for (const op of operationsList) {
//     const [start, end, value] = op;
//     diffArray[start] += value;
//     if (end + 1 <= n) {
//         diffArray[end + 1] -= value;
//     }
// }

// // for final result use prifics sum
// const finalArray = [...initialArr]; // start array copy
// let currentSum = 0;

// for (let i = 0; i < n; i++) {
//     currentSum += diffArray[i];
//     finalArray[i] += currentSum;
// }

// console.log("start:", initialArr);
// console.log("end :", finalArray);




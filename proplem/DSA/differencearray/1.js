// function shiftingLetters(s, shifts) {
//   const n = s.length;
//   const diff = Array(n + 1).fill(0);

//   for (const [start, end, dir] of shifts) {
//     const val = dir === 1 ? 1 : -1;
//     diff[start] += val;
//     if (end + 1 < n) diff[end + 1] -= val;
//   }

//   // Prefix sum
//   for (let i = 1; i < n; i++) {
//     diff[i] += diff[i - 1];
//   }

//   // Apply shifts
//   let res = "";
//   for (let i = 0; i < n; i++) {
//     const shift = (diff[i] % 26 + 26) % 26; // handle negative
//     const newChar = String.fromCharCode(
//       ((s.charCodeAt(i) - 97 + shift) % 26) + 97
//     );
//     res += newChar;
//   }
//   return res;
// }







// /**
//  * Applies multiple range update operations to an array using the
//  * difference array technique.
//  *
//  * @param {number} arrSize The size of the original array.
//  * @param {Array<Array<number>>} updates An array of updates, where each
//  *   update is an array [startIndex, endIndex, value].
//  * @returns {Array<number>} The final array after all updates are applied.
//  */
// function applyMultipleRangeUpdates(arrSize, updates) {
//   // Create a difference array of size (arrSize + 1), initialized with zeros.
//   // The extra element is for handling updates that extend to the last index.
//   const diffArray = new Array(arrSize + 1).fill(0);

//   // Step 1: Record all updates in the difference array.
//   for (const [start, end, value] of updates) {
//     diffArray[start] += value;
//     if (end + 1 < diffArray.length) {
//       diffArray[end + 1] -= value;
//     }
//   }

//   // Step 2: Build the final array by computing the prefix sum of the difference array.
//   const finalArray = new Array(arrSize).fill(0);
//   let currentSum = 0;
//   for (let i = 0; i < arrSize; i++) {
//     currentSum += diffArray[i];
//     finalArray[i] = currentSum;
//   }

//   return finalArray;
// }

// // --- Your example operations ---
// // The original array is [0, 0, 0, 0], so its size is 4.
// // Operations:
// // 1. 1 to 3, add 5 -> [1, 3, 5]
// // 2. 2 to 3, subtract 3 -> [2, 3, -3]
// // 3. 0 to 2, add 10 -> [0, 2, 10]
// // (Plus 12 more operations)

// const updates = [
//   [1, 3, 5],
//   [2, 3, -3],
//   [0, 2, 10],
//   // Add your remaining 12 operations here...
//   // [startIndex, endIndex, value],
//   // ...
// ];

// // Assuming your initial array size is 4.
// const initialArraySize = 4;
// const finalResult = applyMultipleRangeUpdates(initialArraySize, updates);

// console.log(`Final Array after all updates: [${finalResult}]`);





// Start array with initial values
const initialArr = [23, 56, 67, 90, 57];
const n = initialArr.length;
console.log(n);


// index 0 base.
// Operation list (start, end, value)
const operationsList = [
    [1, 3, 5],    // Add 5 to indices 1, 2, 3
    [2, 3, -3],   // Subtract 3 from indices 2, 3
    [0, 2, 10]    // Add 10 to indices 0, 1, 2
];

// 1. Make difference array
const diffArray = new Array(n + 1).fill(0);
console.log(diffArray);


// 2. Apply updates to the difference array
for (const op of operationsList) {
    const [start, end, value] = op;
    diffArray[start] += value;
    if (end + 1 <= n) {
        diffArray[end + 1] -= value;
    }
}

// 3. Create the final array by applying prefix sum to initial values
// We copy the initial array to a new array to store the result
const finalArray = [...initialArr];
let currentSum = 0;

for (let i = 0; i < n; i++) {
    currentSum += diffArray[i];
    finalArray[i] += currentSum;
}

console.log("Start array:", initialArr);
console.log("Difference array after updates:", diffArray);
console.log("Final array:", finalArray);




// function diffranceArray(a,updates){
//   let diff= new Array(a.length);
//  diff[0]=a[0]
//   for(let i=1; i<a.length; i++){
//     diff[i]=a[i]-a[i-1]

//   }

//   for(let[l,r,val]of updates){
//     diff[l]+=val;
//     if(r+1<a.length){
//       diff[r+1]-=val
//     }
//   }

//   let result=new Array(a.length);
//   result[0]=diff[0];
//   for(let i=1; i<a.length; i++){
//     result[i]=result[i-1]+diff[i]
//   }
//   return result;

// }


// console.log(diffranceArray([2,3,4,5,6,4],[[2,4,2],[3,5,-2]]));
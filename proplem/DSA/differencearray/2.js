// Starting array
const arr = [0, 0, 0, 0];
const ops = [
  [1, 3, 5],
 
];

// Step 1: Make difference array (1 extra size)
const diff = new Array(arr.length + 1).fill(0);
// console.log(diff);//[0,0,0,0,0]


// Step 2: Apply operations
for (let [start, end, val] of ops) {
   
    
    
    
  diff[start] += val;

  
  if (end + 1 < diff.length) diff[end + 1] -= val;//console.log(diff);

   console.log(diff);
}


// Step 3: Build final array using prefix sum
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += diff[i];
  arr[i] += sum;
  console.log(sum);
  
}

// Output
console.log("Final Array:", arr);

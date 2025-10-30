let arr = [1, 2, 2, 3,3,4, 1];
let unique = 0;

for (let i = 0; i < arr.length; i++) {
    unique ^= arr[i];  // XOR operation
}

console.log("Unique Number:", unique);
//give a string s and an integer k ,return the  longth of the longest substring of s   such 
// that the frequency of each character in this substring is greater than or equal to k 
// input s="aaabb"   k=3  output = 3 
// input s="ababbc"   k=2  output = 5 
//IMP THINK substring = the continuous part of mean we can take charactor start end and center  but continuous part . 

// let str = "aaabbbcccdddeeefffggghhhiiijjjkkklllmmmnnnooopppqqqrrrssstttuuuvvvwwwxxxyyyzzzabcabcabcxyzxyzxyz";
// let arr=[...str]
// let result=[];
// let sum = 0;
// let k = 2;
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]!=="$"){
//         let count=1;
//         for(let j=i+1;j<arr.length;j++){
//             if(arr[i]==arr[j]){
//              arr[j]="$";
//              count++;
//             }
//         }     
//      result.push(arr[i],count);
//         if(count>=k){
//             sum=sum+count;
            
//         }
//     }

// }
// result=result.join("");
// console.log(result);

    



// let str="Hello";
// let deleted = str.replace("Hello", "wertyuiopldrftgyhujikol"); 
// console.log(deleted);  // (empty string)





// Optimized Character Frequency for large strings
let str = "ababbc"; // Example input, huge input can be streamed
let k = 2;

// Step 1: Create frequency array for 'a' to 'z'
let freq = new Array(26).fill(0);

// Step 2: Count frequencies in single pass
for (let i = 0; i < str.length; i++) {
    let index = str.charCodeAt(i) - 97; // 'a' => 0, 'b' => 1, ...
    freq[index]++;
}

// Step 3: Build frequency string and sum
let result = "";
let sum = 0;
for (let i = 0; i < 26; i++) {
    if (freq[i] > 0) {
        let char = String.fromCharCode(i + 97);
        result += char + freq[i];
        if (freq[i] >= k) sum += freq[i];
    }
}

console.log("Frequency String:", result);   // Output: a2b3c1
console.log("Sum of chars with count ≥ k:", sum); // Output: 5









// Description:
// Given a string, return a new string showing each character followed by its frequency in 
// the order of first appearance.

// Examples:

// Input: "ababbc" → Output: "a2b3c1"

// Input: "aaaabbcc" → Output: "a4b2c2"

// Constraints:

// Only letters, case sensitive.

// Length ≤ 10^5

let str = "aaabbbcccdddeeefffggghhhiiijjjkkklllmmmnnnooopppqqqrrrssstttuuuvvvwwwxxxyyyzzzabcabcabcxyzxyzxyz";
let arr=[...str]
let result=[];
let sum = 0;
let k = 2;
for (let i = 0; i < arr.length; i++) {
    if(arr[i]!=="$"){
        let count=1;
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]==arr[j]){
             arr[j]="$";
             count++;
            }
        }     
     result.push(arr[i],count);
        if(count>=k){
            sum=sum+count;
            
        }
    }

}
result=result.join("");
console.log(result);
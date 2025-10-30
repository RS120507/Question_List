
// input array=[1,2,3,4] output=[1,3,6,10]


let array=[1,2,3,4];
let result=[];
let sum=0;
for(let i=0;i<array.length;i++){
    sum=sum+array[i];
    result.push(sum)
}
console.log(result);

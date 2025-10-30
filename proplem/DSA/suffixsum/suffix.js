





let array=[1,2,3];
let result=[];
let sum=0;
for(let i=array.length-1;i>=0;i--){
    sum=sum+array[i];
  result.unshift(sum);
}
console.log(result);

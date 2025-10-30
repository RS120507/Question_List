let a=[1,2,3,1,2,3,4,5,5,4,3,2,1,1,2,3,4,4,5,5,4,3];
let result=[];
for(let i=0;i<a.length;i++){
    if(!result.includes(a[i])){
        result.push(a[i]);
    }
}
console.log(result);

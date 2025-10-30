let str="6759";
// let arr=[];
let sum=0;

for(let i=0;i<str.length;i++){
    let s="";
    for(let j=i;j<str.length;j++){
        s= s+str[j];
        //  console.log(s);
        // arr.push(Number(s));
        sum=sum+Number(s)
    }
}
   console.log(sum);

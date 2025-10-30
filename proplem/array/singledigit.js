let number =1234567890;
let sum=0;

 
while(number>9){
    sum=0;
    while(number>0){
sum=sum+number%10;
number=Math.floor(number/10);
    }
    number=sum
}
console.log(sum);

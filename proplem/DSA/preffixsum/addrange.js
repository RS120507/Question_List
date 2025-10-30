let arr = [-2, 0, 3, -5, 2, -1];
let sum = 0;
let s = 2;
let l = 5;
let add = 0;


for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
    // console.log(sum);

    if (i >= s && i <= l) {
        add = add + sum;
        // console.log(add);
    }

}
console.log(add);

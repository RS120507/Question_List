let str = "abcq";
let substr = [];
for (let i = 0; i < str.length; i++) {
    let s = "";
    for (let j = i; j < str.length; j++) {
        s += str[j];
        substr.push(s)
    }
}
console.log(substr);






















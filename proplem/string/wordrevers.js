let a = "Learning never stops.";
let s = "";
let b = "";
for (let i = a.length - 1; i >= 0; i--) {
    if (a[i] != " ") {
        b = a[i] + b;
    } else {
        s += b + " ";
        b = "";

    }
}
s += b;
console.log(s);
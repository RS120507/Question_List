let a = [1, 1, 1, 1, 2];
for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
        if (a[j] > a[j + 1]) {
            let temp = a[j];
            a[j] = a[j + 1];
            a[j + 1] = temp;
        }
    }

}
let allsame = true;
for (let k = 0; k < a.length; k++) {

    if (a[k] !== a[0]) {
        allsame = false;
        break;
    }
}
if (allsame) {
    console.log("-1");

} else {
    console.log("2");
}
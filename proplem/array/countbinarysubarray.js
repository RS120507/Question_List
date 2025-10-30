function countsubbarray(a) {
    let count1 = 0;
    let count2 = 0;
    let result = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] === 0) {
            count1++;
        } else {
            count2++;
        }
    }
    if (count1 === count2) {
        result = count1 * 2;
    } else if (count1 < count2) {
        result = count1 * 2;
    } else {
        result = count2 * 2;
    }
    return result;
}
console.log(countsubbarray([0, 0, 1, 1, 1]));
console.log(countsubbarray([0, 1, 0, 1, 0, 1, 0, 1]));
console.log(countsubbarray([0, 1, 0, 1, 0, 1, 0, 1]));
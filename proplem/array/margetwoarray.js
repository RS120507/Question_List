function margetwoarray(arra1, array2) {
    for (let i = 0; i < array2.length; i++) {
        arra1.push(array2[i]);
    }
    return arra1;
}
console.log(margetwoarray([1, 2, 3], [4, 5, 6]));

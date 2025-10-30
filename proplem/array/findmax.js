
function findmax(n1, n2, n3, n4) {
    if (n1 > n2) {
        m = n1;
    } else {
        m = n2;
    }

    if (m > n3) {
        m = m;
    } else { m = n3 }

    if (m > n4) {
        m = m;
    } else { m = n4 }

    return m;
}
console.log(findmax( 18, 10, 15,9));
console.log(findmax( 56, 19, 15,9));
console.log(findmax( 17, 10, 15,9));
console.log(findmax( 18, 4, 15,9));
console.log(findmax( 1, 10, 15,9));
console.log(findmax( 1, 0, 15,9));
